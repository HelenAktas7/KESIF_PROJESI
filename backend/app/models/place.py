from sqlalchemy import Column, Integer, String, Float, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.database.connection import Base

class Place(Base):
    __tablename__ = "places"

    id = Column(Integer, primary_key=True)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    lat = Column(Float)
    lng = Column(Float)

    city_id = Column(Integer, ForeignKey("cities.id"))
    category_id = Column(Integer, ForeignKey("categories.id"))

    images = relationship(
        "PlaceImage",
        back_populates="place",
        cascade="all, delete-orphan"
    )

    def to_dict(self):
     images = [{"url": img.image_url} for img in self.images]

     return {
        "id": self.id,
        "title": self.title,
        "description": self.description,
        "lat": self.lat,
        "lng": self.lng,

        # 👇 ESKİ FRONTEND İÇİN
        "photos": images,

        # 👇 YENİ / TEMİZ API İÇİN
        "images": images,
    }


