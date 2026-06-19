const Cart = {
  get() { return JSON.parse(localStorage.getItem('cart') || '[]'); },
  save(cart) { localStorage.setItem('cart', JSON.stringify(cart)); this.updateBadge(); },
  add(productId, qty = 1) {
    const cart = this.get();
    const product = getProductById(productId);
    if (!product) return;
    const existing = cart.find(i => i.id === productId);
    if (existing) { existing.qty += qty; } else { cart.push({ id: productId, qty }); }
    this.save(cart);
    showToast(`${product.name} added to cart!`, 'success');
  },
  remove(productId) {
    this.save(this.get().filter(i => i.id !== productId));
    showToast('Item removed from cart.', 'info');
  },
  updateQty(productId, qty) {
    const cart = this.get();
    const item = cart.find(i => i.id === productId);
    if (item) { item.qty = Math.max(1, qty); this.save(cart); }
  },
  clear() { localStorage.removeItem('cart'); this.updateBadge(); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  total() {
    return this.get().reduce((s, i) => {
      const p = getProductById(i.id);
      return p ? s + parseFloat(getDiscountedPrice(p.price, p.discount)) * i.qty : s;
    }, 0);
  },
  updateBadge() {
    document.querySelectorAll('.cart-badge').forEach(el => {
      const c = this.count();
      el.textContent = c;
      el.classList.toggle('hidden', c === 0);
    });
  }
};

function renderCart() {
  const container = document.getElementById('cart-items');
  const emptyMsg = document.getElementById('cart-empty');
  const summarySection = document.getElementById('cart-summary');
  if (!container) return;
  const cart = Cart.get();
  if (cart.length === 0) {
    container.innerHTML = '';
    if (emptyMsg) emptyMsg.classList.remove('hidden');
    if (summarySection) summarySection.classList.add('hidden');
    return;
  }
  if (emptyMsg) emptyMsg.classList.add('hidden');
  if (summarySection) summarySection.classList.remove('hidden');
  container.innerHTML = cart.map(item => {
    const p = getProductById(item.id);
    if (!p) return '';
    const price = getDiscountedPrice(p.price, p.discount);
    const subtotal = (parseFloat(price) * item.qty).toFixed(2);
    return `
    <div class="cart-item flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700" data-id="${p.id}">
      <img src="${p.image}" alt="${p.name}" class="w-20 h-20 object-cover rounded-lg flex-shrink-0">
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold text-gray-800 dark:text-white truncate">${p.name}</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">${p.category}</p>
        <p class="text-indigo-600 dark:text-indigo-400 font-bold mt-1">$${price}</p>
      </div>
      <div class="flex flex-col items-end justify-between gap-2">
        <button onclick="Cart.remove(${p.id}); renderCart(); updateCartSummary();" class="text-red-400 hover:text-red-600 transition-colors">
          <i class="fas fa-trash-alt text-sm"></i>
        </button>
        <div class="flex items-center gap-2 border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
          <button onclick="Cart.updateQty(${p.id}, ${item.qty - 1}); renderCart(); updateCartSummary();" class="w-8 h-8 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">−</button>
          <span class="w-8 text-center font-semibold text-sm dark:text-white">${item.qty}</span>
          <button onclick="Cart.updateQty(${p.id}, ${item.qty + 1}); renderCart(); updateCartSummary();" class="w-8 h-8 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">+</button>
        </div>
        <p class="font-bold text-gray-800 dark:text-white text-sm">$${subtotal}</p>
      </div>
    </div>`;
  }).join('');
  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = Cart.total();
  const discount = parseFloat(localStorage.getItem('cartDiscount') || 0);
  const shipping = subtotal > 0 ? (subtotal > 75 ? 0 : 9.99) : 0;
  const total = Math.max(0, subtotal - discount + shipping);
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('cart-subtotal', `$${subtotal.toFixed(2)}`);
  set('cart-shipping', shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`);
  set('cart-discount-row', discount > 0 ? `-$${discount.toFixed(2)}` : '');
  set('cart-total', `$${total.toFixed(2)}`);
  const dr = document.getElementById('discount-row');
  if (dr) dr.classList.toggle('hidden', discount === 0);
}

function applyCoupon() {
  const codes = { 'SAVE10': 10, 'WELCOME20': 20, 'DEAL15': 15 };
  const input = document.getElementById('coupon-input');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (codes[code]) {
    const disc = (Cart.total() * codes[code] / 100);
    localStorage.setItem('cartDiscount', disc.toFixed(2));
    updateCartSummary();
    showToast(`Coupon applied! ${codes[code]}% off`, 'success');
  } else {
    showToast('Invalid coupon code.', 'error');
  }
}
