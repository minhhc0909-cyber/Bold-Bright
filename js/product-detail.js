// Product Detail Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const productId = BoldBright.getUrlParameter('id');
    
    if (!productId) {
        window.location.href = 'products.html';
        return;
    }

    const product = BoldBright.products.find(p => p.id === parseInt(productId));
    
    if (!product) {
        window.location.href = 'products.html';
        return;
    }

    loadProductDetail(product);
    setupEventListeners(product);
    loadRelatedProducts(product);
});

function loadProductDetail(product) {
    // Update product information
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = BoldBright.formatCurrency(product.price);
    
    if (product.salePrice) {
        document.getElementById('product-sale-price').textContent = BoldBright.formatCurrency(product.salePrice);
        document.getElementById('product-sale-price').style.display = 'inline';
    } else {
        document.getElementById('product-sale-price').style.display = 'none';
    }
    
    document.getElementById('product-description').textContent = product.description;

    // Load main image
    document.getElementById('main-product-image').src = product.images[0];
    document.getElementById('main-product-image').alt = product.name;

    // Load thumbnail images
    const thumbnailContainer = document.getElementById('thumbnail-container');
    thumbnailContainer.innerHTML = product.images.map((image, index) => `
        <img src="${image}" 
             alt="${product.name} - Image ${index + 1}" 
             class="thumbnail ${index === 0 ? 'active' : ''}"
             data-image="${image}"
             onclick="changeMainImage('${image}', this)">
    `).join('');

    // Load variants
    if (product.variants && product.variants.length > 0) {
        const variantsContainer = document.getElementById('product-variants');
        variantsContainer.innerHTML = product.variants.map((variant, index) => `
            <button class="variant-option ${index === 0 ? 'selected' : ''}" 
                    data-variant="${variant}"
                    onclick="selectVariant(this, '${variant}')">
                ${variant}
            </button>
        `).join('');
    }
}

function setupEventListeners(product) {
    // Add to cart button
    document.getElementById('add-to-cart-btn').addEventListener('click', function() {
        const quantity = parseInt(document.getElementById('quantity').value);
        const selectedVariant = document.querySelector('.variant-option.selected');
        const variant = selectedVariant ? selectedVariant.dataset.variant : null;
        
        BoldBright.cart.addItem(product, quantity, variant);
    });

    // Quantity controls
    document.getElementById('decrease-qty').addEventListener('click', function() {
        const input = document.getElementById('quantity');
        const currentValue = parseInt(input.value);
        if (currentValue > 1) {
            input.value = currentValue - 1;
        }
    });

    document.getElementById('increase-qty').addEventListener('click', function() {
        const input = document.getElementById('quantity');
        const currentValue = parseInt(input.value);
        input.value = currentValue + 1;
    });

    // Quantity input validation
    document.getElementById('quantity').addEventListener('change', function() {
        const value = parseInt(this.value);
        if (isNaN(value) || value < 1) {
            this.value = 1;
        }
    });
}

function changeMainImage(imageSrc, thumbnailElement) {
    // Update main image
    const mainImage = document.getElementById('main-product-image');
    mainImage.style.opacity = '0';
    
    setTimeout(() => {
        mainImage.src = imageSrc;
        mainImage.style.opacity = '1';
    }, 200);

    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    thumbnailElement.classList.add('active');
}

function selectVariant(buttonElement, variant) {
    // Update selected variant
    document.querySelectorAll('.variant-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    buttonElement.classList.add('selected');
}

function loadRelatedProducts(product) {
    const relatedContainer = document.getElementById('related-products');
    const relatedProducts = BoldBright.products
        .filter(p => p.id !== product.id && p.category === product.category)
        .slice(0, 3);

    if (relatedProducts.length === 0) {
        // If no products in same category, show random products
        const randomProducts = BoldBright.products
            .filter(p => p.id !== product.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
        
        relatedContainer.innerHTML = randomProducts.map(relatedProduct => createRelatedProductCard(relatedProduct)).join('');
    } else {
        relatedContainer.innerHTML = relatedProducts.map(relatedProduct => createRelatedProductCard(relatedProduct)).join('');
    }

    // Add event listeners to related product buttons
    relatedContainer.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            const product = BoldBright.products.find(p => p.id === productId);
            BoldBright.cart.addItem(product);
        });
    });

    // Add event listeners to "View Details" buttons
    relatedContainer.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
}

function createRelatedProductCard(product) {
    const currentPrice = product.salePrice || product.price;
    const originalPrice = product.salePrice ? product.price : null;
    
    return `
        <div class="col-md-4 mb-4">
            <div class="card product-card">
                <img src="${product.images[0]}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <div class="product-price mb-3">
                        <span>${BoldBright.formatCurrency(currentPrice)}</span>
                        ${originalPrice ? `<span class="product-sale-price ms-2">${BoldBright.formatCurrency(originalPrice)}</span>` : ''}
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary btn-sm add-to-cart-btn" data-product-id="${product.id}">
                            Add to Cart
                        </button>
                        <button class="btn btn-outline-secondary btn-sm view-details-btn" data-product-id="${product.id}">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}
