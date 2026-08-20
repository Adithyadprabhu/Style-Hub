# 💎 STYLEHUB — Modern Luxury Fashion Editorial & E-Commerce Platform

> **Where Classical Tailoring Meets Digital Precision.**  
> A high-fashion e-commerce experience crafted with dark aesthetics, glassmorphism, kinetic typography, and a client-side state management engine.

---

## 🌐 Live Demo & Hosting

- **Live Website URL**: [https://your-stylehub-link.vercel.app](https://your-stylehub-link.vercel.app) *(Replace with your live host link)*
- **GitHub Repository**: [https://github.com/Adithyadprabhu/Style-Hub](https://github.com/Adithyadprabhu/Style-Hub)

---

## ✨ Features & Highlights

### 🏛️ 1. Haute Couture Editorial Homepage
- **Cinematic Hero**: Immersive high-fashion photography overlay with animated typography reveals.
- **Interactive Lookbook**: Interactive studio canvas showcasing collections with fluid particle physics.
- **Kinetic Typography & Parallax**: Scroll-scrubbed oversized brand statements with dynamic letter-spacing expansion and dual-directional ticker marquees.

### 👗 2. Luxury Catalog & Collections
- **Multi-Category Browsing**: Dedicated departments for Women's, Men's, Kids, and Haute Couture.
- **Smart Filtering & Sorting**: Filter by category, tags, and price points with live sorting.
- **Interactive Quick View**: Inspect piece details, size guides, and high-resolution visuals directly from the collection grid.

### 🛍️ 3. Cart Drawer & Bag Experience
- **Slide-out Mini Cart**: Fast slide drawer with animated counters, quantity modifiers, and subtotal calculation.
- **Dedicated Bag Page**: Itemized summary with discount coupons and estimated shipping calculators.
- **Fly-to-Cart Animations**: Visual feedback when adding pieces to the shopping bag.

### 💳 4. Express Checkout
- Multi-step checkout with instant address autofill from saved profiles.
- Dynamic delivery calculation, discount code verification, and itemized invoice summary.
- Order confirmation with instant dispatch notification.

### 👤 5. VIP Customer Account & Dashboard
- **Interactive Profile Avatar**: Click to upload or change profile photos with local storage persistence.
- **Order Tracking**: Comprehensive order ledger featuring **Estimated Delivery Dates** and status tags.
- **Curated Wishlist**: Save favorite pieces with real-time cross-tab synchronization.
- **Address Book Manager**: Add, edit, remove, and assign default delivery destinations.

### 🔐 6. Neumorphic Authentication
- Neumorphic 3D login and registration portal.
- Real-time password confirmation validation with match indicators.
- Seamless, flicker-free page transitions into the shopping experience.

---

## 🛠️ Tech Stack

- **Core**: Semantic HTML5, Vanilla JavaScript (ES6+), CSS3
- **Styling**: Tailwind CSS (Utility classes), Custom CSS Design Tokens & Glassmorphic Utilities
- **Typography**: Playfair Display (Serif Editorial) & Outfit / Manrope (Clean Modern Sans)
- **Icons**: Google Material Symbols Outlined, FontAwesome 6
- **State Management**: `Store` class with `localStorage` persistence and cross-tab `CustomEvent` synchronization

---

## 📂 Project Structure

```
Style-Hub/
├── index.html                    # Root entry point & router
├── README.md                     # Project documentation
└── frontend/
    ├── css/
    │   ├── account-dashboard.css # Dashboard & account layout styles
    │   └── styles.css            # Master styles, animations & design tokens
    ├── js/
    │   ├── app.js                # UI engine, modals, animations & scroll parallax
    │   └── store.js              # State management, cart, wishlist & products data
    ├── images/                   # Product assets & editorial imagery
    ├── index.html                # Editorial homepage
    ├── login.html                # Neumorphic login & registration
    ├── auth.html                 # Unified authentication view
    ├── collection.html           # Product catalog & lookbook
    ├── product.html              # Product details view
    ├── couture.html              # Haute couture atelier showcase
    ├── cart.html                 # Shopping bag view
    ├── checkout.html             # Express checkout & payment
    ├── account.html              # User account & orders dashboard
    ├── about.html                # Brand heritage & sustainability
    └── contact.html              # Customer support & VIP concierge
```

---

## 🚀 Getting Started

### Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/Adithyadprabhu/Style-Hub.git
   cd Style-Hub
   ```

2. Run with any local HTTP server or VS Code Live Server:
   - **VS Code Live Server**: Right-click `frontend/index.html` (or `frontend/login.html`) and select **"Open with Live Server"**.
   - **Python HTTP Server**:
     ```bash
     python -m http.server 5500
     ```
   - **Node HTTP Server**:
     ```bash
     npx serve .
     ```

3. Open your browser at `http://localhost:5500`.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
