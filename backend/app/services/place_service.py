from app.database.connection import get_session
from app.models.place import Place


def create_place(data):
    session = get_session()
    try:
        place = Place(
            title=data["title"],
            description=data.get("description"),
            history_text=data.get("history_text"),
            category_id=data["category_id"],
            city=data["city"],
            district=data.get("district"),
            price=data.get("price"),
            open_time=data.get("open_time"),
            close_time=data.get("close_time"),
            closed_day=data.get("closed_day"),
            difficulty_level=data.get("difficulty_level"),
            duration=data.get("duration"),
            lat=data.get("lat"),
            lng=data.get("lng"),
        )

        session.add(place)
        session.commit()
        session.refresh(place)
        return place

    except Exception as e:
        session.rollback()
        raise e

    finally:
        session.close()
