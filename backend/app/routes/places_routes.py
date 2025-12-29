from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.models.route import Route
from app.serializers.place_serializer import place_serializer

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
            "places": [place_serializer(p) for p in rows]  
        }), 200

    finally:
        session.close()


@bp.route("/routes/<int:route_id>", methods=["GET"])
def route_detail(route_id):
    session = get_session()
    try:
        route = session.query(Route).get(route_id)

        if not route:
            return jsonify({"success": False}), 404

        return jsonify({
            "success": True,
            "route": {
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
            }
        })
    finally:
        session.close()
