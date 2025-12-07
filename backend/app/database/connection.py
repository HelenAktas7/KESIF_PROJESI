import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.config import DATABASE_URL

Base = declarative_base()
_engine = None
_SessionLocal = None

def init_engine():
    global _engine, _SessionLocal
    if _engine is None:
        logging.info("Initializing DB engine with url: %s", DATABASE_URL)
        _engine = create_engine(DATABASE_URL, echo=False, future=True)
        _SessionLocal = sessionmaker(bind=_engine, autoflush=False, autocommit=False, future=True)
    return _engine, _SessionLocal

def get_session():
    if _SessionLocal is None:
        init_engine()
    return _SessionLocal()
