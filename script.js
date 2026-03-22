const close = document.getElementById('close')
const nav = document.getElementById('navbar')
const bar = document.getElementById("bar")

if (bar){
    bar.addEventListener('click', ()=> {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', ()=>{
        nav.classList.remove('active');
    })
}

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const products = [
    { id: 1, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f1.jpg' },
    { id: 2, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f2.jpg' },
    { id: 3, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f3.jpg' },
    { id: 4, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f4.jpg' },
    { id: 5, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f5.jpg' },
    { id: 6, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f6.jpg' },
    { id: 7, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f7.jpg' },
    { id: 8, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/f8.jpg' },
    { id: 9, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n1.jpg' },
    { id: 10, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n2.jpg' },
    { id: 11, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n3.jpg' },
    { id: 12, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n4.jpg' },
    { id: 13, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n5.jpg' },
    { id: 14, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n6.jpg' },
    { id: 15, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n7.jpg' },
    { id: 16, name: 'Cartoon Astronaut T-Shirts', brand: 'adidas', price: 78, image: 'img/products/n8.jpg' }
];

// Add to cart functionality
document.addEventListener('DOMContentLoaded', function() {
    const cartIcons = document.querySelectorAll('.cart-icon');
    cartIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const productId = parseInt(this.getAttribute('data-product-id'));
            addToCart(productId);
        });
    });

    if (document.getElementById('cart-items')) {
        displayCart();
    }

    updateCartCount();
});

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    showNotification('Product added to cart!', 'success');
    updateCartCount();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function displayCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 50px;">Your cart is empty</td></tr>';
        updateTotals();
        return;
    }

    cart.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><a href="#" onclick="removeFromCart(${index})"><i class="far fa-times-circle"></i></a></td>
            <td><img src="${item.image}" alt="" /></td>
            <td>${item.name}</td>
            <td>$${item.price}</td>
            <td><input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${index}, this.value)" /></td>
            <td>$${(item.price * item.quantity).toFixed(2)}</td>
        `;
        cartItemsContainer.appendChild(row);
    });

    updateTotals();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
    updateCartCount();
}

function updateQuantity(index, newQuantity) {
    const quantity = parseInt(newQuantity);
    if (quantity > 0) {
        cart[index].quantity = quantity;
        saveCart();
        displayCart();
    }
}

function updateTotals() {
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');

    if (!subtotalElement || !totalElement) return;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal;

    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    totalElement.innerHTML = `<strong>$${total.toFixed(2)}</strong>`;
}

function applyCoupon() {
    const couponCode = document.getElementById('coupon-code').value.toUpperCase();
    if (couponCode === 'DISCOUNT10') {
        showNotification('10% discount applied!', 'success');
    } else {
        showNotification('Invalid coupon code', 'error');
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    cart = [];
    saveCart();
    displayCart();
    updateCartCount();
    
    showNotification('Order placed successfully! Thank you for shopping with us.', 'success');
}

function updateCartCount() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    
    cartCountElements.forEach(element => {
        const previousCount = parseInt(element.textContent) || 0;
        element.textContent = '';
        element.style.display = cartCount > 0 ? 'inline-block' : 'none';
        
        if (cartCount > previousCount && cartCount > 0) {
            element.classList.add('pulse');
            setTimeout(() => {
                element.classList.remove('pulse');
            }, 300);
        }
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">
                ${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
            </span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="closeNotification(this)">×</button>
        </div>
    `;

    const existingNotifications = document.querySelectorAll('.notification');
    const topOffset = 20 + (existingNotifications.length * 70); // 70px spacing between notifications
    notification.style.top = `${topOffset}px`;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        closeNotification(notification.querySelector('.notification-close'));
    }, 4000);
}

function closeNotification(closeBtn) {
    const notification = closeBtn.closest('.notification');
    notification.classList.remove('show');
    
    setTimeout(() => {
        const remainingNotifications = document.querySelectorAll('.notification');
        remainingNotifications.forEach((notif, index) => {
            notif.style.top = `${20 + (index * 70)}px`;
        });
        
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}