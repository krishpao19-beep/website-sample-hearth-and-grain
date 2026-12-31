# Hearth & Grain — Sourdough Micro-Bakery (Website Sample)

A warm, mobile-first website sample for **Hearth & Grain**, a fictional neighborhood sourdough micro-bakery founded by Maren Solberg in Portland, OR.

## Features
- **Hero & Quick Info Above the Fold**: Live open hours, storefront address, Google store rating badge, and direct CTAs.
- **Interactive Weekly Bake Menu**: 10 artisanal breads and pastries with unique product photography, dietary tags (`Sourdough`, `Pastry`, `Vegan`, `Contains Nuts`, `Weekend Only`), instant client-side filtering, and `Sold Out` states.
- **Product Ratings & Tasting Notes**: Per-product star ratings and review modal persisted in `localStorage`.
- **Weekend Pre-Order / Loaf Reservation**: Synced bag controls, Saturday/Sunday pickup windows, form validation, and a **Pay at Pickup** confirmation receipt with reference code.
- **Our Story & Baking Process**: Commissary-to-storefront story, stone-milled flour, 36-hour cold fermentation, and deck-oven baking.
- **Store Rating & Google Search/Maps SEO**: Store review form with highlight tags, embedded map, and dynamically synced Schema.org `Bakery` + `AggregateRating` JSON-LD.
- **Wholesale Inquiries & Weekly Menu Drop**: Validated café wholesale inquiry form and footer newsletter signup.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React icons

## Run Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```
