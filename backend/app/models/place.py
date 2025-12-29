from sqlalchemy import Column, Integer, String, Float, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.database.connection import Base
from app.models.city import City
class Place(Base):
    __tablename__ = "places"

    id = Column(Integer, primary_key=True)

    title = Column(String(255), nullable=False)
    description = Column(Text)

    history_text = Column(Text)
    price = Column(String(64))
    district = Column(String(120))
    difficulty_level = Column(String(64))
    duration = Column(String(64))

    lat = Column(Float)
    lng = Column(Float)

    city_id = Column(Integer, ForeignKey("cities.id"))
    category_id = Column(Integer, ForeignKey("categories.id"))
    city = relationship("City", back_populates="places")

    images = relationship(
        "PlaceImage",
        back_populates="place",
        cascade="all, delete-orphan"
    )
