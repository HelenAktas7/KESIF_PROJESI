from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.category import Category
from app.utils.auth_middleware import admin_required
from sqlalchemy import func
from app.models.place import Place
import re 
def slugify(text: str) -> str:
    text = text.lower().strip()
    text = (
        text.replace("ğ", "g")
            .replace("ü", "u")
            .replace("ş", "s")
            .replace("ı", "i")
            .replace("ö", "o")
            .replace("ç", "c")
    )
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"\s+", "-", text)
    text = re.sub(r"-+", "-", text)
    return text

bp = Blueprint("admin_categories", __name__)

@bp.route("/categories", methods=["GET"])
@admin_required
def list_categories_admin():
    session = get_session()
    try:
        place_counts = (
            session.query(
                Place.category_id.label("category_id"),
                func.count(Place.id).label("place_count")
            )
            .group_by(Place.category_id)
            .subquery()
        )

        results = (
            session.query(
                Category,
                func.coalesce(place_counts.c.place_count, 0).label("place_count")
            )
            .outerjoin(
                place_counts,
                place_counts.c.category_id == Category.id
            )
            .all()
        )

        return jsonify({
            "categories": [
                {
                    **category.to_dict(),
                    "place_count": int(place_count)
                }
                for category, place_count in results
            ]
        })
    finally:
        session.close()

@bp.route("/categories", methods=["POST"])
@admin_required
def create_category():
    session = get_session()
    data = request.json or {}

    name = data.get("name")
    code = data.get("code")

    if not name:
        return jsonify({"error": "name zorunlu"}), 400

    # code gönderilmezse otomatik üret
    if not code:
        code = slugify(name)

    # code benzersiz mi kontrol et
    exists = session.query(Category).filter(Category.code == code).first()
    if exists:
        return jsonify({"error": "Bu kategori kodu zaten mevcut"}), 400

    category = Category(name=name, code=code)
    session.add(category)
    session.commit()

    return jsonify({
        "category": category.to_dict()
    }), 201


@bp.route("/categories/<int:category_id>", methods=["DELETE"])
@admin_required
def delete_category(category_id):
    session = get_session()

    category = session.query(Category).get(category_id)
    if not category:
        return jsonify({"error": "Kategori bulunamadı"}), 404

    session.delete(category)
    session.commit()

    return jsonify({"success": True})

@bp.route("/categories/<int:category_id>", methods=["PUT"])
@admin_required
def update_category(category_id):
    session = get_session()
    data = request.json

    try:
        category = session.query(Category).get(category_id)
        if not category:
            return jsonify({"error": "Kategori bulunamadı"}), 404

        name = data.get("name")
        code = data.get("code")

        if not name or not code:
            return jsonify({"error": "name ve code zorunlu"}), 400

        category.name = name
        category.code = code

        session.commit()

        return jsonify({
            "category": category.to_dict()
        })
    finally:
        session.close()

