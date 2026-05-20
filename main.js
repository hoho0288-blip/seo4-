document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;

    // Get category from URL or data attribute
    const category = productGrid.dataset.category;
    const filteredProducts = products.filter(p => p.category === category);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">NT$ ${product.price.toLocaleString()}</p>
        `;
        card.onclick = () => {
            window.location.href = `product.html?id=${product.id}`;
        };
        productGrid.appendChild(card);
    });
});

// For Product Detail Page
function loadProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = products.find(p => p.id === id);

    if (product) {
        document.getElementById('product-name').innerText = product.name;
        document.getElementById('product-price').innerText = `NT$ ${product.price.toLocaleString()}`;
        document.getElementById('product-desc').innerText = product.desc;
        document.getElementById('product-img').src = product.img;
        document.getElementById('product-category').innerText = categories[product.category];
    }
}
