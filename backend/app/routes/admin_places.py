from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.models.place_image import PlaceImage
from app.services.upload_service import upload_photo
from app.utils.auth_middleware import admin_required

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

        if not city_id:
            return jsonify({"success": False, "error": "Şehir zorunlu"}), 400

        if not category_id:
            return jsonify({"success": False, "error": "Kategori zorunlu"}), 400

        place = Place(
            title=data.get("title"),
            description=data.get("description"),
            history_text=data.get("history_text"),
            city_id=int(city_id),
            district=data.get("district"),
            category_id=int(category_id),
            price=data.get("price"),
            open_time=data.get("open_time"),
            close_time=data.get("close_time"),
            closed_day=data.get("closed_day"),
            difficulty_level=data.get("difficulty_level"),
            duration=data.get("duration"),
            lat=data.get("lat"),
            lng=data.get("lng"),
        )

        session.add(place)
        session.commit()

        photo_urls = []
        for f in files:
            url = upload_photo(f)
            photo_urls.append(url)
            session.add(PlaceImage(place_id=place.id, image_url=url))

        session.commit()

        return jsonify({
            "success": True,
            "id": place.id,
            "photos": photo_urls
        }), 201

    except Exception as e:
        session.rollback()
        print("ADMIN CREATE ERROR:", e)
        return jsonify({"success": False, "error": str(e)}), 500

    finally:
        session.close()

@bp.route("/places", methods=["GET"])
@admin_required
def list_places():
    session = get_session()

    try:
        query = session.query(Place)

        category_id = request.args.get("category_id")
        if category_id:
            query = query.filter(Place.category_id == int(category_id))

        city_id = request.args.get("city_id")
        if city_id:
            query = query.filter(Place.city_id == int(city_id)) 

        places = query.all()
        payload = []

        for p in places:
         data = p.to_dict()   # TÜM frontend uyumlu
         data["category_id"] = p.category_id
         data["city_id"] = p.city_id
        payload.append(data) 

        return jsonify({"success": True, "places": payload})

    except Exception as e:
        print("ADMIN LIST ERROR:", e)
        return jsonify({"success": False, "error": str(e)}), 500

    finally:
        session.close()



@bp.route("/places/<int:place_id>", methods=["DELETE"])
@admin_required
def delete_place(place_id):
    session = get_session()

    try:
        place = session.query(Place).filter(Place.id == place_id).first()

        if not place:
            return jsonify({"success": False, "message": "Yer bulunamadı"}), 404

        for img in place.images:
            session.delete(img)

        session.delete(place)
        session.commit()

        return jsonify({"success": True, "message": "Yer silindi"}), 200

    except Exception as e:
        session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500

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

        return jsonify({"success": True, "place": place.to_dict()})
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
            "title",
            "description",
            "history_text",
            "district",
            "price",
            "lat",
            "lng",
            "difficulty_level",
            "duration",
            "category_id",
            "city_id",
        ]:
            if field in data:
                value = data.get(field)
                if field in ["category_id", "city_id"] and value:
                    value = int(value)
                setattr(place, field, value)

        files = request.files.getlist("photos")
        for f in files:
            url = upload_photo(f)
            session.add(PlaceImage(place_id=place.id, image_url=url))

        session.commit()
        return jsonify({"success": True})

    except Exception as e:
        session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500

    finally:
        session.close()
