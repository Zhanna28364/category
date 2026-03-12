CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT
);
CREATE TABLE IF NOT EXISTS manufacturers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100)
);
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    quantity INTEGER DEFAULT 0,
    category_id INTEGER,
    manufacturer_id INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (manufacturer_id) REFERENCES manufacturers(id)
);
INSERT INTO categories (name, description) VALUES 
    ('Электроника', 'Товары для дома и развлечений'),
    ('Одежда', 'Мужская и женская одежда'),
    ('Книги', 'Художественная и учебная литература');
INSERT INTO manufacturers (name, country) VALUES 
    ('Samsung', 'Южная Корея'),
    ('Zara', 'Испания'),
    ('Эксмо', 'Россия');
INSERT INTO products (name, description, price, quantity, category_id, manufacturer_id) VALUES 
    ('Смартфон Galaxy A52', 'Хороший смартфон с отличной камерой', 25000.00, 15, 1, 1),
    ('Футболка базовая', 'Хлопковая футболка белого цвета', 1200.00, 50, 2, 2),
    ('Книга "Мастер и Маргарита"', 'Роман Михаила Булгакова', 450.00, 30, 3, 3),
    ('Ноутбук Samsung', 'Для работы и учебы', 55000.00, 7, 1, 1);