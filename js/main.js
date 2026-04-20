// Bold Bright LLC - Main JavaScript File

// Product Data
const products = [
    {
        id: 1,
        name: "Classic Engraved Keychain",
        price: 15.99,
        salePrice: 12.99,
        description: "Elegant stainless steel keychain with custom engraving. Perfect for personal gifts or corporate branding.",
        images: [
            "Product/1/main-image-1.jpeg",
            "Product/1/main-image-2.jpeg",
            "Product/1/main-image-3.jpeg",
            "Product/1/main-image-4.jpeg",
            "Product/1/main-image-5.jpeg"
        ],
        variants: ["Silver", "Gold", "Rose Gold"],
        category: "Classic"
    },
    {
        id: 2,
        name: "Premium Leather Keychain",
        price: 24.99,
        salePrice: 19.99,
        description: "Genuine leather keychain with metal engraving plate. Sophisticated and durable design.",
        images: [
            "Product/2/main-image-1.jpeg",
            "Product/2/main-image-2.jpeg",
            "Product/2/main-image-3.jpeg",
            "Product/2/main-image-4.jpeg",
            "Product/2/main-image-5.jpeg"
        ],
        variants: ["Black", "Brown", "Tan"],
        category: "Premium"
    },
    {
        id: 3,
        name: "Minimalist Circle Keychain",
        price: 18.99,
        salePrice: 14.99,
        description: "Modern circular design with precision engraving. Sleek and contemporary style.",
        images: [
            "Product/3/main-image-1.jpeg",
            "Product/3/main-image-2.jpeg",
            "Product/3/main-image-3.jpeg",
            "Product/3/main-image-4.jpeg",
            "Product/3/main-image-5.jpeg"
        ],
        variants: ["Silver", "Black", "Gold"],
        category: "Modern"
    },
    {
        id: 4,
        name: "Heart Shaped Keychain",
        price: 16.99,
        salePrice: 13.99,
        description: "Romantic heart-shaped keychain perfect for anniversaries and special occasions.",
        images: [
            "Product/4/main-image-1.jpeg",
            "Product/4/main-image-2.jpeg",
            "Product/4/main-image-3.jpeg",
            "Product/4/main-image-4.jpeg",
            "Product/4/main-image-5.jpeg"
        ],
        variants: ["Silver", "Gold", "Rose Gold"],
        category: "Romantic"
    },
    {
        id: 5,
        name: "Custom Photo Keychain",
        price: 22.99,
        salePrice: 18.99,
        description: "Personalized keychain with embedded photo and custom engraving. Capture your memories.",
        images: [
            "Product/5/main-image-1.jpeg",
            "Product/5/main-image-2.jpeg",
            "Product/5/main-image-3.jpeg",
            "Product/5/main-image-4.jpeg",
            "Product/5/main-image-5.jpeg"
        ],
        variants: ["Rectangle", "Oval", "Circle"],
        category: "Personalized"
    },
    {
        id: 6,
        name: "Business Card Keychain",
        price: 19.99,
        salePrice: 15.99,
        description: "Professional keychain with business card design. Perfect for networking and corporate gifts.",
        images: [
            "Product/6/main-image-1.jpeg",
            "Product/6/main-image-2.jpeg",
            "Product/6/main-image-3.jpeg",
            "Product/6/main-image-4.jpeg",
            "Product/6/main-image-5.jpeg"
        ],
        variants: ["Silver", "Black", "Gold"],
        category: "Business"
    }
];

// Shopping Cart Management
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
    }

    addItem(product, quantity = 1, variant = null) {
        const existingItem = this.items.find(item => 
            item.id === product.id && item.variant === variant
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity,
                variant,
                cartId: Date.now()
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showNotification('Product added to cart!', 'success');
    }

    removeItem(cartId) {
        this.items = this.items.filter(item => item.cartId !== cartId);
        this.saveCart();
        this.updateCartCount();
        this.showNotification('Product removed from cart!', 'info');
    }

    updateQuantity(cartId, quantity) {
        const item = this.items.find(item => item.cartId === cartId);
        if (item) {
            item.quantity = quantity;
            this.saveCart();
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => {
            const price = item.salePrice || item.price;
            return total + (price * item.quantity);
        }, 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const count = this.getItemCount();
        document.querySelectorAll('.cart-count').forEach(badge => {
            badge.textContent = count;
        });
    }

    showNotification(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `custom-toast alert alert-${type}`;
        toast.innerHTML = `
            <div class="d-flex align-items-center">
                <div class="flex-grow-1">${message}</div>
                <button type="button" class="btn-close ms-2" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;

        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        container.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartCount();
    }
}

// Initialize Cart
const cart = new ShoppingCart();

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load Featured Products on Home Page
    if (document.getElementById('featured-products')) {
        loadFeaturedProducts();
    }

    // Load All Products on Products Page
    if (document.getElementById('products-grid')) {
        loadAllProducts();
    }

    // Newsletter Form
    const newsletterForms = document.querySelectorAll('#newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            cart.showNotification(`Thank you for subscribing with ${email}!`, 'success');
            this.reset();
        });
    });
});

// Load Featured Products
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    const featuredProducts = products.slice(0, 3);
    
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    
    // Add event listeners to buttons
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            const product = products.find(p => p.id === productId);
            cart.addItem(product);
        });
    });
}

// Load All Products
function loadAllProducts() {
    const container = document.getElementById('products-grid');
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add event listeners to buttons
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            const product = products.find(p => p.id === productId);
            cart.addItem(product);
        });
    });

    // Add event listeners to "View Details" buttons
    container.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
}

// Create Product Card HTML
function createProductCard(product) {
    const currentPrice = product.salePrice || product.price;
    const originalPrice = product.salePrice ? product.price : null;
    
    return `
        <div class="col-md-4 mb-4">
            <div class="card product-card">
                <img src="${product.images[0]}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description.substring(0, 100)}...</p>
                    <div class="product-price mb-3">
                        <span>$${currentPrice.toFixed(2)}</span>
                        ${originalPrice ? `<span class="product-sale-price ms-2">$${originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                            Add to Cart
                        </button>
                        <button class="btn btn-outline-secondary view-details-btn" data-product-id="${product.id}">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Get URL Parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Format Currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Debounce Function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });

    return isValid;
}

// Loading State
function showLoading(button, originalText) {
    button.disabled = true;
    button.innerHTML = '<span class="loading"></span> Loading...';
}

function hideLoading(button, originalText) {
    button.disabled = false;
    button.textContent = originalText;
}

// Image Lazy Loading
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize Lazy Loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Export functions for use in other files
window.BoldBright = {
    cart,
    products,
    formatCurrency,
    getUrlParameter,
    validateForm,
    showLoading,
    hideLoading
};
