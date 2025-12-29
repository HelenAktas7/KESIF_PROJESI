from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.serializers.place_serializer import place_serializer
import math
from sqlalchemy.orm import joinedload


bp = Blueprint("public_places_routes", __name__)



def haversine(lat1, lng1, lat2, lng2):
    R = 6371  # km
    d_lat = math.radians(lat2 - lat1)
    d_lng = math.radians(lng2 - lng1)

    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lng / 2) ** 2
    )

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

@bp.route("/public/places/<int:place_id>", methods=["GET"])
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

@bp.route("/public/places/map", methods=["GET"])
def places_for_map():
    session = get_session()
    try:
        places = (
            session.query(Place)
            .filter(Place.lat.isnot(None), Place.lng.isnot(None))
            .all()
        )

        return jsonify({
            "places": [
                {
                    "id": p.id,
                    "title": p.title,
                    "lat": p.lat,
                    "lng": p.lng
                }
                for p in places
            ]
        })
    finally:
        session.close()



@bp.route("/places", methods=["GET"])
def list_places():
    session = get_session()
    try:
        lat = request.args.get("lat")
        lng = request.args.get("lng")
        city_id = request.args.get("city_id")

        q = session.query(Place)

    
        if city_id:
            places = q.filter(Place.city_id == int(city_id)).all()
            return jsonify({
                "success": True,
                "places": [place_serializer(p) for p in places]

            })

   
        if lat and lng:
            user_lat = float(lat)
            user_lng = float(lng)

            nearby = []

            for place in q.all():
                if place.lat is None or place.lng is None:
                    continue

                dist = haversine(
                    user_lat, user_lng,
                    place.lat, place.lng
                )

                if dist <= 50:
                    data = place_serializer(place)
                    data["distance_km"] = round(dist, 1)
                    nearby.append(data)

            nearby.sort(key=lambda x: x["distance_km"])

            return jsonify({
                "success": True,
                "places": nearby
            })

    
        places = q.all()
        return jsonify({
            "success": True,
            "places": [place_serializer(p) for p in places]
        })

    finally:
        session.close()
