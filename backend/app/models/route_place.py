from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base


class RoutePlace(Base):
    __tablename__ = "route_places"

    id = Column(Integer, primary_key=True)
    route_id = Column(Integer, ForeignKey("routes.id"), nullable=False)
    place_id = Column(Integer, ForeignKey("places.id"), nullable=False)
    order_index = Column(Integer, nullable=False)

    route = relationship("Route", back_populates="places")
    place = relationship("Place")
