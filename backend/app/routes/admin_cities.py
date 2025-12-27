from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.city import City
from app.utils.auth_middleware import admin_required

bp = Blueprint("admin_cities", __name__)

from flask import Blueprint, jsonify
from app.database.connection import get_session
from app.models.city import City
from app.models.place import Place
from app.utils.auth_middleware import admin_required
from sqlalchemy import func

bp = Blueprint("admin_cities", __name__)

@bp.route("/cities", methods=["GET"])
@admin_required
def list_cities():
    session = get_session()
    try:
        results = (
            session.query(
                City,
                func.count(Place.id).label("place_count")
            )
            .outerjoin(Place, Place.city_id == City.id)
            .group_by(City.id)
            .all()
        )

        return jsonify({
            "cities": [
                {
                    **city.to_dict(),
                    "place_count": place_count
                }
                for city, place_count in results
            ]
        })
    finally:
        session.close()


@bp.route("/cities", methods=["POST"])
@admin_required
def create_city():
    session = get_session()
    data = request.json

    name = data.get("name")
    code = data.get("code")

    if not name or not code:
        return jsonify({"error": "name ve code zorunlu"}), 400

    exists = session.query(City).filter(
        (City.name == name) | (City.code == code)
    ).first()

    if exists:
        return jsonify({"error": "Bu şehir zaten var"}), 400

    city = City(name=name, code=code)
    session.add(city)
    session.commit()

    return jsonify({"success": True, "city": city.to_dict()}), 201


@bp.route("/cities/<int:city_id>", methods=["PUT"])
@admin_required
def update_city(city_id):
    session = get_session()
    data = request.json

    city = session.query(City).get(city_id)
    if not city:
        return jsonify({"error": "Şehir bulunamadı"}), 404

    city.name = data.get("name", city.name)
    session.commit()

    return jsonify({"success": True})

@bp.route("/cities/<int:city_id>", methods=["DELETE"])
@admin_required
def delete_city(city_id):
    session = get_session()

    city = session.query(City).get(city_id)
    if not city:
        return jsonify({"error": "Şehir bulunamadı"}), 404

    session.delete(city)
    session.commit()

    return jsonify({"success": True})
