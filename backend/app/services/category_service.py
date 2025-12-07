from app.models.category import Category
from app.database.connection import get_session
from sqlalchemy.exc import SQLAlchemyError
import logging

def list_categories():
    session = get_session()
    try:
        rows = session.query(Category).all()
        return [r.to_dict() for r in rows]
    except SQLAlchemyError:
        logging.exception("Failed to list categories")
        return []
    finally:
        session.close()

def seed_categories(defaults):
    session = get_session()
    try:
        for name, code in defaults:
            exists = session.query(Category).filter_by(code=code).first()
            if not exists:
                session.add(Category(name=name, code=code))
        session.commit()
    except SQLAlchemyError:
        session.rollback()
        logging.exception("Failed to seed categories")
        raise
    finally:
        session.close()
