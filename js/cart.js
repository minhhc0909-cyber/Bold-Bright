// Shopping Cart Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    setupEventListeners();
});

function loadCartItems() {
    const cartItems = BoldBright.cart.items;
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');

    if (cartItems.length === 0) {
        cartEmpty.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }

    cartEmpty.style.display = 'none';
    cartContent.style.display = 'flex';

    cartItemsContainer.innerHTML = cartItems.map(item => createCartItemHTML(item)).join('');

    // Add event listeners to cart item controls
    cartItemsContainer.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const cartId = parseInt(this.dataset.cartId);
            BoldBright.cart.removeItem(cartId);
            loadCartItems();
            updateOrderSummary();
        });
    });

    cartItemsContainer.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const cartId = parseInt(this.dataset.cartId);
            const quantity = parseInt(this.value);
            
            if (quantity < 1) {
                this.value = 1;
                return;
            }
            
            BoldBright.cart.updateQuantity(cartId, quantity);
            updateOrderSummary();
        });
    });

    cartItemsContainer.querySelectorAll('.decrease-qty').forEach(btn => {
        btn.addEventListener('click', function() {
            const cartId = parseInt(this.dataset.cartId);
            const input = document.querySelector(`.quantity-input[data-cart-id="${cartId}"]`);
            const currentValue = parseInt(input.value);
            
            if (currentValue > 1) {
                input.value = currentValue - 1;
                BoldBright.cart.updateQuantity(cartId, currentValue - 1);
                updateOrderSummary();
            }
        });
    });

    cartItemsContainer.querySelectorAll('.increase-qty').forEach(btn => {
        btn.addEventListener('click', function() {
            const cartId = parseInt(this.dataset.cartId);
            const input = document.querySelector(`.quantity-input[data-cart-id="${cartId}"]`);
            const currentValue = parseInt(input.value);
            
            input.value = currentValue + 1;
            BoldBright.cart.updateQuantity(cartId, currentValue + 1);
            updateOrderSummary();
        });
    });

    updateOrderSummary();
}

function createCartItemHTML(item) {
    const price = item.salePrice || item.price;
    const itemTotal = price * item.quantity;
    
    return `
        <div class="cart-item">
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${item.images[0]}" alt="${item.name}" class="img-fluid">
                </div>
                <div class="col-md-4">
                    <h5>${item.name}</h5>
                    ${item.variant ? `<p class="text-muted mb-0">Variant: ${item.variant}</p>` : ''}
                    <p class="mb-0">${BoldBright.formatCurrency(price)}</p>
                </div>
                <div class="col-md-3">
                    <div class="quantity-control">
                        <button class="decrease-qty" data-cart-id="${item.cartId}">-</button>
                        <input type="number" 
                               class="quantity-input" 
                               value="${item.quantity}" 
                               min="1" 
                               data-cart-id="${item.cartId}">
                        <button class="increase-qty" data-cart-id="${item.cartId}">+</button>
                    </div>
                </div>
                <div class="col-md-2">
                    <h5>${BoldBright.formatCurrency(itemTotal)}</h5>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-danger btn-sm remove-item-btn" data-cart-id="${item.cartId}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function updateOrderSummary() {
    const subtotal = BoldBright.cart.getTotal();
    const shipping = subtotal > 0 ? 5.00 : 0; // Free shipping for empty cart
    const tax = subtotal * 0.08; // 8% tax rate
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = BoldBright.formatCurrency(subtotal);
    document.getElementById('shipping').textContent = BoldBright.formatCurrency(shipping);
    document.getElementById('tax').textContent = BoldBright.formatCurrency(tax);
    document.getElementById('total').textContent = BoldBright.formatCurrency(total);
}

function setupEventListeners() {
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (BoldBright.cart.items.length === 0) {
                BoldBright.cart.showNotification('Your cart is empty!', 'warning');
                return;
            }
            
            // In a real application, this would redirect to a checkout page
            BoldBright.cart.showNotification('Proceeding to checkout...', 'info');
            
            // For demo purposes, we'll just show a message
            setTimeout(() => {
                if (confirm('This is a demo. In a real application, you would be taken to a secure checkout page. Would you like to clear your cart?')) {
                    BoldBright.cart.clearCart();
                    loadCartItems();
                    updateOrderSummary();
                }
            }, 1000);
        });
    }
}
