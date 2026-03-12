from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class Category(BaseModel):
    id: int
    name: str
    description: Optional[str] = None

    class Config:
        from_attributes = True

class Manufacturer(BaseModel):
    id: int
    name: str
    country: Optional[str] = None

    class Config:
        from_attributes = True

class Product(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float
    quantity: int
    category_id: int
    manufacturer_id: int
    created_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True