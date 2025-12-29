from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base


class Route(Base):
    __tablename__ = "routes"

    id = Column(Integer, primary_key=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)

    city_id = Column(Integer, ForeignKey("cities.id"), nullable=True)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)

    duration = Column(String(50), nullable=True)
    distance_km = Column(Integer, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    places = relationship(
        "RoutePlace",
        back_populates="route",
        cascade="all, delete-orphan",
        order_by="RoutePlace.order_index"
    )
