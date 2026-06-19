const Wishlist = {
  get() { return JSON.parse(localStorage.getItem('wishlist') || '[]'); },
  save(list) { localStorage.setItem('wishlist', JSON.stringify(list)); this.updateBadge(); },
  add(productId) {
    const list = this.get();
    if (!list.includes(productId)) {
      list.push(productId);
      this.save(list);
      const p = getProductById(productId);
      showToast(`${p?.name} added to wishlist!`, 'success');
    } else {
      this.remove(productId);
    }
  },
  remove(productId) {
    this.save(this.get().filter(id => id !== productId));
    showToast('Removed from wishlist.', 'info');
  },
  has(productId) { return this.get().includes(productId); },
  count() { return this.get().length; },
  updateBadge() {
    document.querySelectorAll('.wishlist-badge').forEach(el => {
      const c = this.count();
      el.textContent = c;
      el.classList.toggle('hidden', c === 0);
    });
  }
};

function renderWishlist() {
  const container = document.getElementById('wishlist-items');
  const emptyMsg = document.getElementById('wishlist-empty');
  if (!container) return;
  const list = Wishlist.get();
  if (list.length === 0) {
    container.innerHTML = '';
    if (emptyMsg) emptyMsg.classList.remove('hidden');
    return;
  }
  if (emptyMsg) emptyMsg.classList.add('hidden');
  container.innerHTML = list.map(id => {
    const p = getProductById(id);
    if (!p) return '';
    const price = getDiscountedPrice(p.price, p.discount);
    return `
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden group">
      <div class="relative">
        <img src="${p.image}" alt="${p.name}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300">
        <button onclick="Wishlist.remove(${p.id}); renderWishlist();" class="absolute top-2 right-2 w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow text-red-500 hover:bg-red-50 transition-colors">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-gray-800 dark:text-white mb-1 truncate">${p.name}</h3>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-indigo-600 dark:text-indigo-400 font-bold">$${price}</span>
          ${p.discount > 0 ? `<span class="text-gray-400 line-through text-sm">$${p.price.toFixed(2)}</span>` : ''}
        </div>
        <button onclick="Cart.add(${p.id}); Wishlist.remove(${p.id}); renderWishlist();" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium transition-colors text-sm">
          <i class="fas fa-shopping-cart mr-1"></i> Move to Cart
        </button>
      </div>
    </div>`;
  }).join('');
}
