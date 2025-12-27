from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.utils.geo import distance_km
import math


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
    place = session.query(Place).get(place_id)

    if not place:
        return jsonify({"success": False}), 404

    images = place.images or []

    return jsonify({
    "success": True,
    "place": {
        **place.to_dict(),
        "images": [img.image_url for img in images]
    }
})


@bp.route("/public/places/map", methods=["GET"])
def places_for_map():
    session = get_session()
    places = session.query(Place).all()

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

@bp.route("/places", methods=["GET"])
def list_places():
    session = get_session()
    try:
        lat = request.args.get("lat")
        lng = request.args.get("lng")
        city_id = request.args.get("city_id")

        q = session.query(Place)

        # 1️⃣ ŞEHRE GÖRE
        if city_id:
            places = q.filter(Place.city_id == int(city_id)).all()
            return jsonify({
                "places": [p.to_dict() for p in places]
            })

        # 2️⃣ KONUMA GÖRE (50 KM)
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
                    data = place.to_dict()
                    data["distance_km"] = round(dist, 1)
                    nearby.append(data)

            nearby.sort(key=lambda x: x["distance_km"])

            return jsonify({
                "places": nearby
            })

        # 3️⃣ HİÇ PARAMETRE YOK
        places = q.all()
        return jsonify({
            "places": [p.to_dict() for p in places]
        })

    finally:
        session.close()



