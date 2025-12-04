// Sample product data
const products = [
    {
        id: 1,
        name: "Hydrating Face Serum",
        price: 45,
        image: "https://via.placeholder.com/300x250/ffe4e1/8b5a3c?text=Serum",
        category: "Skincare",
        ingredients: ["Hyaluronic Acid", "Vitamin C", "Aloe Vera"],
        description: "A luxurious serum that deeply hydrates and rejuvenates your skin.",
        reviews: [
            { user: "Sarah", rating: 5, comment: "Amazing product! My skin feels so soft." },
            { user: "Emma", rating: 4, comment: "Great hydration, will buy again." }
        ]
    },
    {
        id: 2,
        name: "Rose Petal Lip Balm",
        price: 15,
        image: "https://via.placeholder.com/300x250/ffe4e1/8b5a3c?text=Lip+Balm",
        category: "Lips",
        ingredients: ["Rose Extract", "Beeswax", "Jojoba Oil"],
        description: "Nourishing lip balm with natural rose scent.",
        reviews: [
            { user: "Lily", rating: 5, comment: "Love the scent and how moisturizing it is!" }
        ]
    },
    {
        id: 3,
        name: "Lavender Eye Cream",
        price: 35,
        image: "https://via.placeholder.com/300x250/ffe4e1/8b5a3c?text=Eye+Cream",
        category: "Skincare",
        ingredients: ["Lavender Oil", "Peptides", "Green Tea"],
        description: "Gentle cream to reduce puffiness and dark circles.",
        reviews: [
            { user: "Anna", rating: 4, comment: "Works well, subtle lavender scent." }
        ]
    },
    {
        id: 4,
        name: "Pearl Powder Foundation",
        price: 50,
        image: "https://via.placeholder.com/300x250/ffe4e1/8b5a3c?text=Foundation",
        category: "Makeup",
        ingredients: ["Pearl Powder", "Silica", "Vitamin E"],
        description: "Natural-looking foundation with a luminous finish.",
        reviews: [
            { user: "Mia", rating: 5, comment: "Perfect coverage and glow!" }
        ]
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';

// DOM elements
const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');

// Load products
function loadProducts(category = 'all') {
    productGrid.innerHTML = '';
    const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Filter products by category
function filterProducts(category) {
    currentCategory = category;
    loadProducts(category);
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    saveCart();
    alert(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartCount();
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => filterProducts(btn.dataset.category));
    });
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
        const productId = parseInt(e.target.dataset.id);
        addToCart(productId);
    }
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});