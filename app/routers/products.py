from fastapi import APIRouter, HTTPException
from typing import List
from app.database import get_db
from app.models import Product
router = APIRouter(prefix="/products", tags=["products"])
@router.get("/all", response_model=List[Product])
async def get_all_products():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT p.*, c.name as category_name, m.name as manufacturer_name 
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
    """)
    products = cursor.fetchall()
    conn.close()
    return [dict(product) for product in products]
@router.get("/get/{product_id}", response_model=Product)
async def get_product(product_id: int):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT p.*, c.name as category_name, m.name as manufacturer_name 
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
        WHERE p.id = ?
    """, (product_id,))
    product = cursor.fetchone()
    conn.close()
    if product is None:
        raise HTTPException(status_code=404, detail="Товар не найден")
    return dict(product)