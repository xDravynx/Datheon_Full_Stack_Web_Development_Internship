# ModernStore — E-Commerce Product Catalog & Interactive Shopping Cart

A React storefront built for **Task 4 (Intermediate)** of the [Datheon Full Stack Web Development Internship](https://www.datheon.in/training/catalog/full-stack-web-development-internship#tasks-syllabus) task pack. It fetches live catalog data from [FakeStoreAPI](https://fakestoreapi.com/products), renders product cards with ratings and badges, filters by category, and persists a slide-out shopping cart in `localStorage` with a Dark Gothic visual theme.

## Features

- **Live API Integration:** Fetches products from `https://fakestoreapi.com/products` with loading, error, and request-abort handling (`AbortController`).
- **Product Cards & Badges:** Displays product imagery, star ratings with review counts, pricing, category tags, and **Top Rated** badges for items rated `4.0+`.
- **Category Filtering:** Filter across **All**, **Electronics**, **Jewelry**, and **Clothing** (combining `men's clothing` and `women's clothing`).
- **Persistent Slide-Out Cart Drawer:** Saves cart state in `localStorage` via `useLocalStorage` so items survive page reloads.
- **Cart Calculations:** Supports quantity increment/decrement, item removal, **Subtotal**, **Tax (8%)**, **Shipping** (free at `$100+`, otherwise `$9.99`), and **Total**.
- **Dark Gothic Theme:** Obsidian radial backdrop, crimson-velvet actions, antique-gold accents, darkened image wells, and `Cinzel` + `Inter` typography.

## Project Structure

```text
task-4-ecommerce-store-react/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── hooks/
    │   └── useLocalStorage.js
    └── components/
        ├── Navbar.jsx
        ├── CategoryFilter.jsx
        ├── ProductCard.jsx
        └── CartDrawer.jsx