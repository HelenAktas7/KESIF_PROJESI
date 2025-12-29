from flask import Blueprint, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.models.category import Category
from app.serializers.place_serializer import place_serializer

bp = Blueprint("home_routes", __name__)

@bp.route("/home", methods=["GET"])
def home_data():
    session = get_session()
    try:
        def by_category(code, limit=8):
            return (
                session.query(Place)
                .join(Category, Category.id == Place.category_id)
                .filter(Category.code == code)
                .limit(limit)
                .all()
            )

        experiences = by_category("adventure")
        history = by_category("history")
        food = by_category("food")
        nature = by_category("nature")


        map_places = (
            session.query(Place)
            .filter(Place.lat.isnot(None), Place.lng.isnot(None))
            .all()
        )

        return jsonify({
            "success": True,
 
            "experiences": [place_serializer(p) for p in experiences],

            "history": [place_serializer(p) for p in history],

            "food": [place_serializer(p) for p in food],

            "nature": [place_serializer(p) for p in nature],

            
            "map_places": [
                {
                    "id": p.id,
                    "title": p.title,
                    "lat": p.lat,
                    "lng": p.lng
                } for p in map_places
            ]
        })
    finally:
        session.close()
