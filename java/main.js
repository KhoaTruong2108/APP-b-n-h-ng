// Lấy phần tử cần dùng
const cartToggle = document.getElementById('cart-toggle');
const cartClose = document.getElementById('cart-close');
const cart = document.getElementById('cart');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const addButtons = document.querySelectorAll('.btn-add');

let cartItems = [];

// Hàm định dạng tiền VNĐ
function formatCurrency(number) {
    return number.toLocaleString('vi-VN') + '₫';
}

// Mở/đóng giỏ
cartToggle.addEventListener('click', () => {
    cart.classList.add('open');
});

cartClose.addEventListener('click', () => {
    cart.classList.remove('open');
});

// Thêm sản phẩm vào giỏ
addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        const id = card.getAttribute('data-id');
        const name = card.getAttribute('data-name');
        const price = Number(card.getAttribute('data-price'));

        // Kiểm tra nếu sản phẩm đã có trong giỏ -> tăng số lượng
        const existing = cartItems.find(item => item.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cartItems.push({ id, name, price, qty: 1 });
        }

        renderCart();
    });
});

function renderCart() {
    cartItemsEl.innerHTML = '';

    let total = 0;
    let totalQty = 0;

    cartItems.forEach(item => {
        const li = document.createElement('li');
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        totalQty += item.qty;

        li.innerHTML = `
            <span>${item.name} x ${item.qty}</span>
            <span>${formatCurrency(itemTotal)}</span>
        `;
        cartItemsEl.appendChild(li);
    });

    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = formatCurrency(total);
}

// Demo nút Thanh toán
const checkoutBtn = document.getElementById('checkout-btn');
checkoutBtn.addEventListener('click', () => {
    if (cartItems.length === 0) {
        alert('Giỏ hàng đang trống!');
        return;
    }
    alert('Đây là demo, chưa có chức năng thanh toán thật.');
});
