# ShopEase — E-Commerce Storefront (React)

Responsive e-commerce frontend built for Milestone Project 2 using React, Vite, React Router, Context API, plain CSS, and the Fake Store API.

## Features
- Product listing from Fake Store API
- Loading and friendly error states
- Product details page
- Search by product title
- Category filter
- Sort by price (low-to-high / high-to-low)
- Cart: add, remove, increase/decrease quantity
- Per-item subtotal and grand total
- Live cart count in navbar
- Cart persistence with localStorage
- Responsive layout for mobile, tablet, and desktop
- 404 page and client-side routing

## Tech stack
React 18, Vite, React Router 6, Context API, Fetch API, CSS.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in terminal.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Deployment
Deploy the repository to Vercel or Netlify. Build command: `npm run build`; output directory: `dist`.

## API
https://fakestoreapi.com

## AI usage note
AI assistance was used to scaffold and debug the project. Review the code and make sure you can explain each component, hook, API request, cart update, and route before submitting or presenting it.

## Viva walkthrough suggestion
Show the product list and loading/error handling, search/filter/sort, open a product detail, add it to cart, change quantity/remove items, refresh to demonstrate persistence, then explain the component/context structure and deployment.
