# ShopLux — Premium E-Commerce Website

A modern, fully responsive e-commerce website built with **HTML5, Tailwind CSS, and Vanilla JavaScript**. No backend, no frameworks — everything runs in the browser using localStorage.

## Live Preview

Open `index.html` in any browser. No server or build step required.

---

## Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure and semantics |
| Tailwind CSS (CDN) | Utility-first styling |
| Vanilla JavaScript | All interactivity and logic |
| localStorage | Cart, wishlist, dark mode persistence |
| Font Awesome 6 | Icons |
| Google Fonts (Inter) | Typography |
| Unsplash / Pravatar | Product and avatar images |

---

## Project Structure

```
e-com/
├── index.html          # Home page
├── shop.html           # Shop / product listing
├── product.html        # Product detail
├── cart.html           # Shopping cart
├── checkout.html       # Checkout & order placement
├── wishlist.html       # Saved items
├── account.html        # Login, register, dashboard
├── about.html          # About us, team, FAQ
├── contact.html        # Contact form
├── 404.html            # Custom not found page
│
├── css/
│   └── style.css       # Custom CSS (animations, glassmorphism, fonts)
│
├── js/
│   ├── products.js     # 20 product dataset + helper functions
│   ├── cart.js         # Cart CRUD logic + render functions
│   ├── wishlist.js     # Wishlist CRUD logic + render functions
│   ├── darkmode.js     # Dark mode toggle with persistence
│   └── main.js         # Shared UI: toast, back-to-top, search, product cards, skeletons
│
└── assets/
    ├── images/
    └── icons/
```

---

## Pages & Features

### Home (`index.html`)
- Hero section with gradient background and glassmorphism badge
- Promo banners (free shipping, secure payment, easy returns)
- Dynamic category grid (auto-generated from product data)
- Featured products (top 8 by rating) with skeleton loaders
- Best sellers section (top 4 by popularity)
- Customer testimonials
- Newsletter subscription with toast confirmation
- Footer with navigation, social links, and payment icons

### Shop (`shop.html`)
- Product grid with URL parameter support (`?category=`, `?search=`, `?sort=`)
- Sidebar filters: category (checkbox), price range (slider), minimum rating (radio)
- Sort options: Most Popular, Price Low→High, Price High→Low, Highest Rated, Newest
- Grid / List view toggle
- Live results count
- "No results" empty state with clear filters button
- Skeleton loaders on initial render

### Product Detail (`product.html`)
- Dynamic page loaded from `?id=` URL parameter
- Thumbnail gallery with main image switcher
- Click-to-zoom on main image
- Star ratings, review count, discount badge
- Specs grid (category, rating, availability, shipping cost)
- Quantity selector
- Add to Cart + Buy Now buttons
- Wishlist toggle button
- 3 mock customer reviews
- Related products section (same category)

### Cart (`cart.html`)
- Live cart items from localStorage
- Per-item quantity increment / decrement
- Remove item button
- Coupon code system — try: `SAVE10`, `WELCOME20`, `DEAL15`
- Order summary: subtotal, discount, shipping (free over $75), total
- Empty cart state with CTA
- Trust badges (Secure, Fast Ship, Returns)

### Checkout (`checkout.html`)
- Multi-step progress indicator
- Shipping details form (first name, last name, email, address, city, zip, country, phone)
- Payment method selector: Credit Card, PayPal, Cash on Delivery
- Credit card fields with auto-formatting
- Frontend form validation with red border highlighting
- Order summary sidebar with scrollable item list
- On submit: clears cart, shows animated success screen with random order number

### Wishlist (`wishlist.html`)
- Grid of saved products
- Remove from wishlist button
- Move to Cart button (adds to cart and removes from wishlist)
- Empty state with CTA
- Clear all button

### Account (`account.html`)
- Login / Register tab switcher
- Password show/hide toggle
- Simulated auth → reveals dashboard
- Dashboard sidebar with Overview, Orders, Profile, Wishlist, Logout tabs
- Overview: stats cards (orders, delivered, wishlist count, total spent)
- Orders tab: mock order history with status badges
- Profile tab: editable form fields

### About (`about.html`)
- Hero banner
- Company story with stats grid
- Values section (Quality, Sustainability, Trust, Customer First)
- Team member cards
- FAQ accordion (expand/collapse)

### Contact (`contact.html`)
- Contact info cards (address, phone, email, social)
- Contact form with subject selector and frontend validation
- Success toast on submit

### 404 (`404.html`)
- Custom not found design
- Links back to Home and Shop

---

## JavaScript Features

### Cart (`js/cart.js`)
```js
Cart.add(productId, qty)     // Add item or increase quantity
Cart.remove(productId)       // Remove item
Cart.updateQty(productId, n) // Set quantity (min 1)
Cart.get()                   // Returns cart array from localStorage
Cart.total()                 // Returns discounted total
Cart.count()                 // Returns total item count
Cart.clear()                 // Empties the cart
Cart.updateBadge()           // Updates all .cart-badge elements
```

### Wishlist (`js/wishlist.js`)
```js
Wishlist.add(productId)      // Add or toggle off
Wishlist.remove(productId)   // Remove item
Wishlist.has(productId)      // Returns boolean
Wishlist.get()               // Returns id array from localStorage
Wishlist.updateBadge()       // Updates all .wishlist-badge elements
```

### Products (`js/products.js`)
```js
getProductById(id)              // Returns product object
getDiscountedPrice(price, disc) // Returns formatted discounted price string
renderStars(rating)             // Returns HTML star icon string
categories                      // Unique category array
products                        // Full 20-product array
```

### Dark Mode (`js/darkmode.js`)
```js
DarkMode.init()    // Called on page load — restores preference
DarkMode.toggle()  // Flips dark class + saves to localStorage
```

### Main (`js/main.js`)
```js
showToast(message, type)        // 'success' | 'error' | 'info' | 'warning'
productCard(product)            // Returns HTML string for a product card
renderSkeletons(container, n)   // Renders n shimmer placeholder cards
```

---

## Coupon Codes

| Code | Discount |
|---|---|
| `SAVE10` | 10% off |
| `WELCOME20` | 20% off |
| `DEAL15` | 15% off |

---

## Design System

- **Primary color:** Indigo (`#6366f1`)
- **Font:** Inter (Google Fonts)
- **Border radius:** `rounded-xl` / `rounded-2xl` (12–16px)
- **Shadows:** `shadow-sm` with hover elevation
- **Dark mode:** Tailwind `dark:` classes, toggled via `document.documentElement.classList`
- **Glassmorphism:** `.glass` utility class with `backdrop-filter: blur`
- **Animations:** Page fade-in, hover translate, shimmer skeleton, toast slide-up

---

## Getting Started

1. Clone or download the repository
2. Open `index.html` in a browser
3. No installation, no build step, no server needed

```bash
# Optional: serve locally with any static file server
npx serve .
# or
python -m http.server 8000
```

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires JavaScript enabled.

---

## License

MIT — free to use, modify, and distribute.
