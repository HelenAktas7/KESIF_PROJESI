from sqlalchemy import Column, Integer, String
from app.database.connection import Base
from sqlalchemy.orm import relationship

class City(Base):
    __tablename__ = "cities"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), unique=True, nullable=False)
    code = Column(String(60), unique=True, nullable=False)
    places = relationship("Place", back_populates="city")

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "code": self.code
        }
