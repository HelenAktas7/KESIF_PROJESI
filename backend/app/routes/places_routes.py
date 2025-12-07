from flask import Blueprint, request, jsonify
from app.database.connection import get_session
from app.models.place import Place

bp = Blueprint("places", __name__)

@bp.route("/", methods=["GET"])
def places_list():
    session = get_session()
    try:
        q = session.query(Place)
        city = request.args.get("city")
        category_id = request.args.get("category_id")
        if city:
            q = q.filter(Place.city.ilike(f"%{city}%"))
        if category_id:
            q = q.filter(Place.category_id == int(category_id))
        rows = q.all()
        return jsonify({"success": True, "places": [r.to_dict() for r in rows]}), 200
    finally:
        session.close()
