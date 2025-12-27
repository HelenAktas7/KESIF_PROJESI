from flask import Blueprint, jsonify
from app.database.connection import get_session
from app.models.city import City

bp = Blueprint("public_cities", __name__)

@bp.route("/cities", methods=["GET"])
def list_cities_public():
    session = get_session()
    try:
        cities = session.query(City).order_by(City.name).all()

        return jsonify({
            "cities": [
                city.to_dict()
                for city in cities
            ]
        })
    finally:
        session.close()
