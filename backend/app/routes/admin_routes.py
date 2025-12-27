from flask import Blueprint, jsonify
from sqlalchemy import func, desc
from app.database.connection import get_session
from app.models.city import City
from app.models.place import Place
from app.models.category import Category
from app.utils.auth_middleware import admin_required

bp = Blueprint("admin_routes", __name__)


@bp.route("/dashboard", methods=["GET"])
@admin_required
def admin_dashboard():
    session = get_session()
    try:
        city_count = session.query(func.count(City.id)).scalar() or 0
        place_count = session.query(func.count(Place.id)).scalar() or 0
        category_count = session.query(func.count(Category.id)).scalar() or 0

        top_cities_q = (
            session.query(
                City.id,
                City.name,
                func.count(Place.id).label("place_count"),
            )
            .outerjoin(Place, Place.city_id == City.id)
            .group_by(City.id)
            .order_by(desc("place_count"))
            .limit(5)
            .all()
        )

        top_cities = [
            {
                "id": c.id,
                "name": c.name,
                "place_count": int(c.place_count or 0),
            }
            for c in top_cities_q
        ]

        latest_places_q = (
            session.query(
                Place.id,
                Place.title,
                City.name.label("city_name"),
                Place.city_id
            )
            .join(City, City.id == Place.city_id)
            .order_by(Place.id.desc())
            .limit(6)
            .all()
        )

        latest_places = [
            {
                "id": p.id,
                "title": p.title,
                "city_name": p.city_name,
                "city_id": p.city_id,
            }
            for p in latest_places_q
        ]

        map_places_q = (
            session.query(
                Place.id,
                Place.title,
                Place.lat,
                Place.lng,
                City.name.label("city_name"),
                Place.city_id
            )
            .join(City, City.id == Place.city_id)
            .filter(
                Place.lat.isnot(None),
                Place.lng.isnot(None)
            )
            .limit(30)
            .all()
        )

        map_places = [
            {
                "id": p.id,
                "title": p.title,
                "lat": float(p.lat),
                "lng": float(p.lng),
                "city_name": p.city_name,
                "city_id": p.city_id,
            }
            for p in map_places_q
        ]

        top_city = top_cities[0] if top_cities else None

        return jsonify({
            "success": True,
            "kpis": {
                "city_count": city_count,
                "place_count": place_count,
                "category_count": category_count,
                "top_city": top_city,
            },
            "top_cities": top_cities,
            "latest_places": latest_places,
            "map_places": map_places 
        })

    except Exception as e:
        print("DASHBOARD ERROR:", e)
        return jsonify({"success": False, "error": str(e)}), 500

    finally:
        session.close()
