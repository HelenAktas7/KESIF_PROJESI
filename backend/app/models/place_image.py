from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base


class PlaceImage(Base):
    __tablename__ = "place_images"

    id = Column(Integer, primary_key=True)
    image_url = Column(String, nullable=False)
    place_id = Column(Integer, ForeignKey("places.id"))

    place = relationship(
        "Place",
        back_populates="images"
    )
