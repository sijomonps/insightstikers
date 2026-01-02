// Product Data
const products = [
    {
        id: 1,
        name: "Custom Spotify Plaque",
        category: "Frames",
        price: 999,
        image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?q=80&w=2662&auto=format&fit=crop",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Mini Polaroid Set (20 pcs)",
        category: "Polaroids",
        price: 499,
        image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2000&auto=format&fit=crop",
        badge: "New"
    },
    {
        id: 3,
        name: "Custom Photo Mug",
        category: "Gifts",
        price: 349,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=2670&auto=format&fit=crop",
        badge: null
    },
    {
        id: 4,
        name: "A4 Photo Frame Collage",
        category: "Frames",
        price: 899,
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2670&auto=format&fit=crop",
        badge: "Trending"
    },
    {
        id: 5,
        name: "Custom Laptop Stickers",
        category: "Stickers",
        price: 199,
        image: "https://images.unsplash.com/photo-1572375992501-4f0f235addaa?q=80&w=2670&auto=format&fit=crop",
        badge: null
    },
    {
        id: 6,
        name: "Printed T-Shirt Black",
        category: "Apparel",
        price: 699,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2000&auto=format&fit=crop",
        badge: "Sale"
    },
    {
        id: 7,
        name: "Magic Photo Cushion",
        category: "Gifts",
        price: 599,
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?q=80&w=2000&auto=format&fit=crop",
        badge: null
    },
    {
        id: 8,
        name: "Acrylic Photo Block",
        category: "Decor",
        price: 1299,
        image: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=2670&auto=format&fit=crop",
        badge: "Premium"
    }
];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const header = document.querySelector('.header');
const cartCount = document.querySelector('.cart-count');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');

// Layout State
let cartItems = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
});

// Render Products
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="badge" style="position:absolute; top:12px; left:12px; background:white; color:var(--primary); box-shadow:var(--shadow-sm);">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                    <button class="action-btn" title="Quick View">
                        <i class="fa-regular fa-eye"></i>
                    </button>
                    <button class="action-btn" title="Wishlist">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info text-center">
                <div class="product-cat">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">₹${product.price}</div>
            </div>
        </div>
    `).join('');
}

// Event Listeners
function setupEventListeners() {
    // Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.background = 'rgba(255, 255, 255, 0.9)';
        }
    });

    // Mobile Menu
    mobileMenuBtn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
        if(nav.style.display === 'block') {
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.background = 'white';
            nav.style.padding = '20px';
            nav.style.boxShadow = 'var(--shadow-lg)';
            
            const list = nav.querySelector('.nav-list');
            list.style.flexDirection = 'column';
            list.style.alignItems = 'center';
            list.style.gap = '20px';
        }
    });
}

// Add to Cart Mockup
function addToCart(id) {
    cartItems++;
    cartCount.textContent = cartItems;
    
    // Simple animation effect on button
    const btn = event.currentTarget;
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.style.background = 'var(--primary)';
    btn.style.color = 'white';
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
        btn.style.background = 'white';
        btn.style.color = 'var(--dark)';
    }, 1500);
}
