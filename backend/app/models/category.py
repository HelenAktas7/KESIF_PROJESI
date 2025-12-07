from sqlalchemy import Column, Integer, String
from app.database.connection import Base

class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), unique=True, nullable=False)
    code = Column(String(60), unique=True, nullable=False)

    def to_dict(self):
        return {"id": self.id, "name": self.name, "code": self.code}
