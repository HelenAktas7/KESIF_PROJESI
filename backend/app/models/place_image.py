from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.connection import Base

class PlaceImage(Base):
    __tablename__ = "place_images"

    id = Column(Integer, primary_key=True)
    place_id = Column(Integer, ForeignKey("places.id"))
    image_url = Column(String(255), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "place_id": self.place_id,
            "image_url": self.image_url
        }
