const products = [
  { id: 1, name: "Premium Wireless Headphones", category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", description: "High-fidelity wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.", price: 299.99, discount: 15, rating: 4.8, reviews: 245, newest: false, popularity: 95 },
  { id: 2, name: "Smart Fitness Watch", category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", description: "Advanced fitness tracker with heart rate monitor, GPS, sleep tracking, and 7-day battery life.", price: 199.99, discount: 20, rating: 4.6, reviews: 189, newest: false, popularity: 90 },
  { id: 3, name: "Minimalist Leather Wallet", category: "Accessories", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", description: "Slim genuine leather wallet with RFID blocking, holds up to 8 cards and cash.", price: 49.99, discount: 0, rating: 4.7, reviews: 312, newest: false, popularity: 80 },
  { id: 4, name: "Running Sneakers Pro", category: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Lightweight performance running shoes with responsive cushioning and breathable mesh upper.", price: 129.99, discount: 10, rating: 4.5, reviews: 420, newest: false, popularity: 92 },
  { id: 5, name: "Casual Linen Shirt", category: "Clothing", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400", description: "Breathable 100% linen shirt perfect for warm weather, available in multiple colors.", price: 59.99, discount: 25, rating: 4.3, reviews: 156, newest: true, popularity: 70 },
  { id: 6, name: "Portable Bluetooth Speaker", category: "Electronics", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", description: "360° surround sound portable speaker with waterproof design and 24-hour playtime.", price: 89.99, discount: 5, rating: 4.6, reviews: 278, newest: false, popularity: 85 },
  { id: 7, name: "Stainless Steel Water Bottle", category: "Accessories", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400", description: "Vacuum insulated bottle keeps drinks cold 24 hours or hot 12 hours. BPA-free.", price: 34.99, discount: 0, rating: 4.9, reviews: 534, newest: false, popularity: 88 },
  { id: 8, name: "Slim Fit Chinos", category: "Clothing", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", description: "Classic slim-fit chino pants made from stretch cotton for all-day comfort.", price: 74.99, discount: 15, rating: 4.4, reviews: 203, newest: false, popularity: 72 },
  { id: 9, name: "Mechanical Keyboard", category: "Electronics", image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400", description: "TKL mechanical keyboard with RGB backlight, tactile switches, and aluminum frame.", price: 149.99, discount: 0, rating: 4.7, reviews: 167, newest: true, popularity: 78 },
  { id: 10, name: "Leather Crossbody Bag", category: "Bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400", description: "Genuine leather crossbody bag with adjustable strap and multiple compartments.", price: 119.99, discount: 10, rating: 4.6, reviews: 298, newest: false, popularity: 82 },
  { id: 11, name: "Polarized Sunglasses", category: "Accessories", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", description: "UV400 polarized sunglasses with lightweight titanium frame and anti-glare lenses.", price: 89.99, discount: 20, rating: 4.5, reviews: 189, newest: false, popularity: 76 },
  { id: 12, name: "Yoga Mat Premium", category: "Sports", image: "https://images.unsplash.com/photo-1601925228958-b8c86f1e7a53?w=400", description: "6mm non-slip eco-friendly yoga mat with alignment lines and carrying strap.", price: 44.99, discount: 0, rating: 4.8, reviews: 445, newest: false, popularity: 83 },
  { id: 13, name: "Ceramic Coffee Mug Set", category: "Home", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400", description: "Set of 4 handcrafted ceramic mugs with modern minimalist design, microwave safe.", price: 39.99, discount: 0, rating: 4.7, reviews: 321, newest: true, popularity: 68 },
  { id: 14, name: "Wireless Charging Pad", category: "Electronics", image: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=400", description: "15W fast wireless charging pad compatible with all Qi-enabled devices.", price: 29.99, discount: 33, rating: 4.4, reviews: 512, newest: false, popularity: 86 },
  { id: 15, name: "Canvas Backpack", category: "Bags", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", description: "Durable 30L canvas backpack with laptop compartment and USB charging port.", price: 79.99, discount: 0, rating: 4.6, reviews: 267, newest: false, popularity: 79 },
  { id: 16, name: "Athletic Shorts", category: "Clothing", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=400", description: "Moisture-wicking performance shorts with 7-inch inseam and side pockets.", price: 34.99, discount: 5, rating: 4.3, reviews: 178, newest: false, popularity: 65 },
  { id: 17, name: "Scented Candle Set", category: "Home", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400", description: "Set of 3 luxury soy wax candles with calming lavender, vanilla, and eucalyptus scents.", price: 54.99, discount: 0, rating: 4.9, reviews: 389, newest: true, popularity: 74 },
  { id: 18, name: "Trail Running Shoes", category: "Footwear", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400", description: "Rugged trail running shoes with aggressive outsole and waterproof upper.", price: 159.99, discount: 12, rating: 4.7, reviews: 234, newest: false, popularity: 81 },
  { id: 19, name: "Resistance Bands Set", category: "Sports", image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400", description: "Set of 5 resistance bands in varying strengths for full-body workouts at home or gym.", price: 24.99, discount: 0, rating: 4.6, reviews: 678, newest: false, popularity: 87 },
  { id: 20, name: "Laptop Sleeve 15\"", category: "Bags", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400", description: "Slim neoprene laptop sleeve with accessory pocket, fits 15-inch laptops.", price: 29.99, discount: 0, rating: 4.5, reviews: 412, newest: true, popularity: 73 }
];

const categories = [...new Set(products.map(p => p.category))];

function getDiscountedPrice(price, discount) {
  return discount > 0 ? (price * (1 - discount / 100)).toFixed(2) : price.toFixed(2);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '<i class="fas fa-star text-yellow-400 text-xs"></i>';
  if (half) html += '<i class="fas fa-star-half-alt text-yellow-400 text-xs"></i>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) html += '<i class="far fa-star text-yellow-400 text-xs"></i>';
  return html;
}

function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}
