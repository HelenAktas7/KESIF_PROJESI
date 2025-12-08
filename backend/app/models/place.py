from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey
from app.database.connection import Base

class Place(Base):
    __tablename__ = "places"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    history_text = Column(Text)
    price = Column(String(64))
    open_time = Column(String(10))
    close_time = Column(String(10))
    closed_day = Column(String(64))
    category_id = Column(Integer, ForeignKey("categories.id"))
    city = Column(String(120))
    district = Column(String(120))
    lat = Column(Float)
    lng = Column(Float)
    difficulty_level = Column(String(64))
    duration = Column(String(64))

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "history_text": self.history_text,
            "price": self.price,
            "open_time": self.open_time,
            "close_time": self.close_time,
            "closed_day": self.closed_day,
            "category_id": self.category_id,
            "city": self.city,
            "district": self.district,
            "lat": self.lat,
            "lng": self.lng,
            "difficulty_level": self.difficulty_level,
            "duration": self.duration
        }
