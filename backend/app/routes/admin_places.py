from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.models.place_image import PlaceImage
from app.services.upload_service import upload_photo
from app.utils.auth_middleware import admin_required
from app.serializers.place_serializer import place_serializer

bp = Blueprint("admin_places_routes", __name__)


@bp.route("/places", methods=["POST"])
@admin_required
def create_place():
    session = get_session()
    try:
        data = request.form
        files = request.files.getlist("photos")

        city_id = data.get("city_id")
        category_id = data.get("category_id")

        if not city_id or not category_id:
            return jsonify({"success": False, "error": "Şehir ve kategori zorunlu"}), 400

     
        place = Place(
            title=data.get("title"),
            description=data.get("description"),
            history_text=data.get("history_text"),
            price=data.get("price"),
            district=data.get("district"),
            difficulty_level=data.get("difficulty_level"),
            duration=data.get("duration"),
            lat=data.get("lat"),
            lng=data.get("lng"),
            city_id=int(data.get("city_id")),
            category_id=int(data.get("category_id")),
        )



        session.add(place)
        session.commit()

        for f in files:
            url = upload_photo(f)
            session.add(PlaceImage(place_id=place.id, image_url=url))

        session.commit()

        return jsonify({
            "success": True,
            "place": place_serializer(place)
        }), 201

    except Exception as e:
        session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500

    finally:
        session.close()


@bp.route("/places", methods=["GET"])
@admin_required
def list_places():
    session = get_session()
    try:
        q = session.query(Place)

        category_id = request.args.get("category_id")
        city_id = request.args.get("city_id")

        if category_id:
            q = q.filter(Place.category_id == int(category_id))

        if city_id:
            q = q.filter(Place.city_id == int(city_id))

        places = q.all()

        return jsonify({
            "success": True,
            "places": [place_serializer(p) for p in places]
        })

    finally:
        session.close()

@bp.route("/places/<int:place_id>", methods=["GET"])
@admin_required
def get_place(place_id):
    session = get_session()
    try:
        place = session.query(Place).get(place_id)
        if not place:
            return jsonify({"success": False}), 404

        return jsonify({
            "success": True,
            "place": place_serializer(place)
        })
    finally:
        session.close()


@bp.route("/places/<int:place_id>", methods=["DELETE"])
@admin_required
def delete_place(place_id):
    session = get_session()
    try:
        place = session.query(Place).get(place_id)
        if not place:
            return jsonify({"success": False}), 404

        session.delete(place)
        session.commit()

        return jsonify({"success": True})
    finally:
        session.close()

@bp.route("/places/<int:place_id>", methods=["PUT"])
@admin_required
def update_place(place_id):
    session = get_session()
    try:
        place = session.query(Place).get(place_id)
        if not place:
            return jsonify({"success": False}), 404

        data = request.form

        for field in [
            "title", "description","district","history_text",
            "price", "district","difficulty_level","duration",
            "lat", "lng", 
            "category_id", "city_id"
        ]:
            if field in data:
                value = data.get(field)
                if field in ["category_id", "city_id"]:
                    value = int(value)
                setattr(place, field, value)

        files = request.files.getlist("photos")
        for f in files:
            url = upload_photo(f)
            session.add(PlaceImage(place_id=place.id, image_url=url))

        session.commit()

        return jsonify({
            "success": True,
            "place": place_serializer(place)
        })

    except Exception as e:
        session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500
    finally:
        session.close()
