from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from app.routers import products
from app.database import init_db
init_db()
app = FastAPI(title="Каталог товаров")
app.mount("/static", StaticFiles(directory="static"), name="static")
app.include_router(products.router)
@app.get("/")
async def root():
    return {"message": "Перейдите на /static/index.html для просмотра каталога"}