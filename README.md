# NehaDeals — Local Grocery & Fast-Food Storefront

**NehaDeals** is an easy-to-use online store website for browsing everyday Indian groceries, dairy, snacks, and fast food — built for both regular shoppers and store managers.

[![Node.js](https://img.shields.io/badge/Node.js-Express%204-339933.svg?logo=nodedotjs&logoColor=white)](package.json)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208-47A248.svg?logo=mongodb&logoColor=white)](models/)
[![Auth](https://img.shields.io/badge/Auth-bcrypt%20%2B%20JWT-000000.svg)](routes/auth.js)
[![Status](https://img.shields.io/badge/Status-Ongoing-amber.svg)](#what-works-today)

---

## What It Does (In Plain English)

- **Shop like a local supermarket:** Browse **38 everyday products** (rice, dal, milk, veggies, chips, burgers, ice cream, and household items) with real product photos and ₹ prices.
- **Find items fast:** Search by name, filter by category, and sort by price or A–Z.
- **Personal account & orders:** Create an account, log in securely, add items to your cart, place an order, check your order history, and leave star-rated reviews.
- **Store Manager view:** Accounts marked as Manager can open a dashboard to see every customer order in one place.

## What Works Today vs. Still To Do

| Feature | Status |
|---|---|
| 38-item product catalog with auto-seeding into MongoDB | Working |
| Search, category filter, and price/name sorting | Working |
| Account signup & login (encrypted passwords with `bcryptjs` + JWT) | Working |
| Product reviews & order history | Working |
| Manager order dashboard | Working |
| Real online payment gateway & server-side price recalculation | Not built yet |
| Keeping cart items after refreshing the page | Not built yet |
| Automated tests & CSRF/XSS hardening | Not built yet |

## How It Connects

```mermaid
flowchart LR
    U["Shopper / Manager Browser\n(PC or Phone)"] --> S["Node.js + Express Server\n(Static Storefront + /api)"]
    S --> DB[("MongoDB\nUsers, Products & Orders")]
```

## How to Run It Yourself

1. **Make sure MongoDB is running** on your computer (default: `mongodb://127.0.0.1:27017`).
2. **Install packages:**
   ```bash
   npm install
   ```
3. **Create your settings file:**
   ```bash
   cp .env.example .env
   ```
   Fill in `MONGO_URI` and any long random text for `JWT_SECRET`.
4. **Start the store:**
   ```bash
   npm start
   ```
5. **Open in your browser:**
   - On this computer: `http://localhost:5000`
   - On your phone (same Wi-Fi/Hotspot): `http://<your-PC-IP>:5000`

*(The first time you load the page, all 38 sample products are automatically added to MongoDB!)*

## Project Files

- `server.js` — starts the web server, connects MongoDB, and serves the store + API
- `models/` — database definitions for `User`, `Product`, and `Order`
- `routes/` — endpoints for login/signup (`auth.js`), products/reviews (`product.js`), and orders (`order.js`)
- `public/index.html` — the full storefront website
- `assets/` — 38 local product images
