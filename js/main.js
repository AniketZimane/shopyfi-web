// Toast notifications
function showToast(message, type = 'info') {
  const colors = { success: 'bg-green-500', error: 'bg-red-500', info: 'bg-blue-500', warning: 'bg-yellow-500' };
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
  const toast = document.createElement('div');
  toast.className = `fixed bottom-4 right-4 z-[9999] flex items-center gap-3 ${colors[type]} text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium transform translate-y-10 opacity-0 transition-all duration-300 max-w-xs`;
  toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${message}</span>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.classList.remove('translate-y-10', 'opacity-0'); });
  setTimeout(() => {
    toast.classList.add('translate-y-10', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Back to top
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('hidden', window.scrollY < 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Mobile menu
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('hidden'));
}

// Search
function initSearch() {
  const input = document.getElementById('search-input');
  const btn = document.getElementById('search-btn');
  const execute = () => {
    const q = input?.value.trim();
    if (q) window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
  };
  btn?.addEventListener('click', execute);
  input?.addEventListener('keydown', e => e.key === 'Enter' && execute());
}

// Product card template
function productCard(p, view = 'grid') {
  const price = getDiscountedPrice(p.price, p.discount);
  const inWishlist = Wishlist.has(p.id);
  return `
  <div class="product-card bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 overflow-hidden group transition-all duration-300 hover:-translate-y-1">
    <div class="relative overflow-hidden">
      <a href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500">
      </a>
      ${p.discount > 0 ? `<span class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">${p.discount}% OFF</span>` : ''}
      ${p.newest ? `<span class="absolute top-2 ${p.discount > 0 ? 'left-16' : 'left-2'} bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">NEW</span>` : ''}
      <button onclick="Wishlist.add(${p.id}); this.querySelector('i').className='fas fa-heart ' + (Wishlist.has(${p.id}) ? 'text-red-500' : 'text-gray-400');" 
        class="absolute top-2 right-2 w-9 h-9 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform">
        <i class="fas fa-heart ${inWishlist ? 'text-red-500' : 'text-gray-300'}"></i>
      </button>
    </div>
    <div class="p-4">
      <p class="text-xs text-indigo-500 dark:text-indigo-400 font-medium mb-1">${p.category}</p>
      <a href="product.html?id=${p.id}"><h3 class="font-semibold text-gray-800 dark:text-white mb-2 leading-tight line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">${p.name}</h3></a>
      <div class="flex items-center gap-1 mb-2">${renderStars(p.rating)}<span class="text-xs text-gray-500 dark:text-gray-400 ml-1">(${p.reviews})</span></div>
      <div class="flex items-center justify-between">
        <div>
          <span class="text-lg font-bold text-indigo-600 dark:text-indigo-400">$${price}</span>
          ${p.discount > 0 ? `<span class="text-sm text-gray-400 line-through ml-1">$${p.price.toFixed(2)}</span>` : ''}
        </div>
        <button onclick="Cart.add(${p.id})" class="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-colors text-sm">
          <i class="fas fa-cart-plus"></i>
        </button>
      </div>
    </div>
  </div>`;
}

// Skeleton loader
function renderSkeletons(container, count = 8) {
  if (!container) return;
  container.innerHTML = Array(count).fill(`
    <div class="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 animate-pulse">
      <div class="bg-gray-200 dark:bg-gray-700 h-52 w-full"></div>
      <div class="p-4 space-y-3">
        <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
      </div>
    </div>`).join('');
}

// Init all on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  DarkMode.init();
  Cart.updateBadge();
  Wishlist.updateBadge();
  initBackToTop();
  initMobileMenu();
  initSearch();
});
