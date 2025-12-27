from flask import Blueprint, jsonify
from app.database.connection import get_session
from app.models.place import Place
from app.models.category import Category
from sqlalchemy.orm import joinedload

bp = Blueprint("home_routes", __name__)

@bp.route("/home", methods=["GET"])
def home_data():
    session = get_session()
    try:
        def places_by_category(code, limit=6):
            return (
                session.query(Place)
                .join(Category, Category.id == Place.category_id)
                .options(joinedload(Place.images))
                .filter(Category.code == code)
                .limit(limit)
                .all()
            )

        experiences = places_by_category("adventure")
        history = places_by_category("history")
        food = places_by_category("food")

        map_places = (
            session.query(Place)
            .filter(Place.lat.isnot(None), Place.lng.isnot(None))
            .all()
        )

        return jsonify({
            "experiences": [p.to_dict() for p in experiences],
            "history": [p.to_dict() for p in history],
            "food": [p.to_dict() for p in food],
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
