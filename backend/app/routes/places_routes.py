from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.utils.auth_middleware import admin_required
from app.services.place_service import create_place
from app.models.route import Route

bp = Blueprint("places", __name__)

@bp.route("/", methods=["GET"])
def places_list():
    session = get_session()
    try:
        q = session.query(Place)

        city_id = request.args.get("city_id")
        category_id = request.args.get("category_id")

        if city_id:
            q = q.filter(Place.city_id == int(city_id))

        if category_id:
            q = q.filter(Place.category_id == int(category_id))

        rows = q.all()
        return jsonify({
            "success": True,
            "places": [r.to_dict() for r in rows]
        }), 200
    finally:
        session.close()
@bp.route("/routes/<int:route_id>", methods=["GET"])
def route_detail(route_id):
    session = get_session()
    route = session.query(Route).get(route_id)

    if not route:
        return jsonify({"error": "Not found"}), 404

    return jsonify({
        "id": route.id,
        "title": route.title,
        "description": route.description,
        "days": route.days,
        "places": [
            {
                "id": rp.place.id,
                "title": rp.place.title,
                "lat": rp.place.lat,
                "lng": rp.place.lng
            }
            for rp in route.places
        ]
    })

