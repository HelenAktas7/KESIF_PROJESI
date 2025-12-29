from flask import Blueprint, jsonify
from sqlalchemy import func
from app.database.connection import get_session
from app.models.route import Route
from app.models.route_place import RoutePlace

bp = Blueprint("public_routes", __name__)


@bp.route("/routes/<int:route_id>", methods=["GET"])
def get_route_detail(route_id):
    session = get_session()

    try:
        route = session.get(Route, route_id)
        if not route:
            return jsonify({"success": False, "error": "Route not found"}), 404

        places = []
        for rp in route.places:
            place = rp.place
            places.append({
                "id": place.id,
                "title": place.title,
                "lat": place.lat,
                "lng": place.lng,
                "order": rp.order_index,
                "images": [img.image_url for img in place.images],
                "main_photo_url": place.images[0].image_url if place.images else None
            })

        return jsonify({
            "success": True,
            "route": {
                "id": route.id,
                "title": route.title,
                "description": route.description,
                "duration": route.duration,
                "distance_km": route.distance_km,
                "places": places
            }
        })

    finally:
        session.close()


@bp.route("/routes", methods=["GET"])
def list_routes():
    session = get_session()

    try:
        routes = session.query(Route).order_by(Route.id.desc()).all()

        data = []
        for r in routes:
            images = []
            for rp in r.places:
                if rp.place.images:
                    images.append(rp.place.images[0].image_url)

            data.append({
                "id": r.id,
                "title": r.title,
                "duration": r.duration,
                "distance_km": r.distance_km,
                "place_count": len(r.places),
                "images": images[:5]  
            })

        return jsonify({
            "success": True,
            "routes": data
        })

    finally:
        session.close()

