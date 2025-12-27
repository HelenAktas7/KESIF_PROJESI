from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.orm import relationship
from app.database.connection import Base

class Route(Base):
    __tablename__ = "routes"

    id = Column(Integer, primary_key=True)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    days = Column(Integer)

    places = relationship("RoutePlace", back_populates="route")
