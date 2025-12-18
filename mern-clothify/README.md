
# MERN Clothify 👕🛍️

A production-ready **e‑commerce clothing** application built with the **MERN stack** (MongoDB, Express.js, React, Node.js). It includes user authentication, product catalog with filters & search, cart, checkout, orders, admin dashboard, and optional Stripe payments.

---
## Features

### Customer
- Sign up / Sign in (JWT)
- Browse products (categories, sizes, colors, price range)
- Full-text search & sorting
- Product detail with reviews
- Cart (persisted in localStorage) & checkout
- Place order, view order history

### Admin
- Manage products (CRUD with image upload placeholder)
- Manage categories & coupons
- Manage orders (fulfillment status)
- Seed sample data

### Technical
- REST API (Express + Mongoose)
- Secure auth (bcrypt + JWT)
- Validation & error handling
- Redux Toolkit on client
- Vite for fast React dev
- Docker compose (Mongo + API + Client)

---
## Quick Start (Local)

> Prerequisites: **Node.js 18+**, **npm**, and **MongoDB** (local or Docker).

1. **Environment setup**
   ```bash
   cp server/.env.example server/.env
   # Edit MONGO_URI, JWT_SECRET, STRIPE_SECRET (optional)
   ```

2. **Install dependencies**
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. **Seed sample data (optional)**
   ```bash
   cd server
   node src/seed/seed.js
   ```

4. **Run servers** (two terminals)
   ```bash
   # Terminal 1: API
   cd server && npm run dev
   # Terminal 2: Client
   cd client && npm run dev
   ```
   - API available at `http://localhost:5000`
   - Client (Vite) at `http://localhost:5173`

---
## Docker (alternative)

```bash
# From project root
docker compose -f docker/docker-compose.yml up -d
```

---
## Project Structure

```
mern-clothify
├── server
│   ├── package.json
│   └── src
│       ├── index.js
│       ├── config/db.js
│       ├── controllers
│       ├── middleware
│       ├── models
│       ├── routes
│       └── seed/seed.js
└── client
    ├── package.json
    └── src
        ├── main.jsx, App.jsx, store
        ├── features (auth/products/cart)
        ├── components
        └── pages
```

---
## Notes
- Stripe payment is wired but optional; use `paymentMethod: 'COD'` for cash-on-delivery.
- Image upload is stubbed with local paths; replace with S3/Cloudinary in production.
- For production builds, set proper CORS origin and secure cookies if you move auth to cookies.

Enjoy building! 🚀
