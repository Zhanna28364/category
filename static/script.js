const API_URL = 'http://localhost:8000';
document.addEventListener('DOMContentLoaded', function() {
    loadAllProducts();
});
async function loadAllProducts() {
    const productList = document.getElementById('productList');
    productList.innerHTML = '<div class="loading">Загрузка товаров...</div>';
    try {
        const response = await fetch(`${API_URL}/products/all`);
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        productList.innerHTML = '<div class="loading">Ошибка загрузки товаров</div>';
        console.error('Error:', error);
    }
}
function displayProducts(products) {
    const productList = document.getElementById('productList');
    if (products.length === 0) {
        productList.innerHTML = '<div class="loading">Товары не найдены</div>';
        return;
    }
    let html = '';
    products.forEach(product => {
        html += `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>${product.description || 'Нет описания'}</p>
                <div class="price">${product.price.toLocaleString()} ₽</div>
                <div class="quantity">В наличии: ${product.quantity} шт.</div>
                <button onclick="showProductDetail(${product.id})">Подробнее</button>
            </div>
        `;
    });
    productList.innerHTML = html;
}
async function showProductDetail(id) {
    try {
        const response = await fetch(`${API_URL}/products/get/${id}`);
        const product = await response.json();
        document.getElementById('productList').style.display = 'none';
        document.getElementById('productDetail').style.display = 'block';
        const detailContent = document.getElementById('detailContent');
        detailContent.innerHTML = `
            <h2>${product.name}</h2>
            <p class="info"><strong>ID:</strong> ${product.id}</p>
            <p class="info"><strong>Описание:</strong> ${product.description || 'Нет описания'}</p>
            <p class="price">${product.price.toLocaleString()} ₽</p>
            <p class="info"><strong>В наличии:</strong> ${product.quantity} шт.</p>
            <p class="info"><strong>Категория:</strong> ${product.category_name || 'Не указана'}</p>
            <p class="info"><strong>Производитель:</strong> ${product.manufacturer_name || 'Не указан'}</p>
            <p class="info"><strong>Дата добавления:</strong> ${new Date(product.created_at).toLocaleDateString()}</p>
        `;
    } catch (error) {
        alert('Ошибка загрузки товара');
        console.error('Error:', error);
    }
}
function hideProductDetail() {
    document.getElementById('productList').style.display = 'grid';
    document.getElementById('productDetail').style.display = 'none';
}
function searchProducts() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(searchText)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}