# GreenThumb — Friendly Houseplants Shop

Live site: https://<your-netlify-site>.netlify.app
Repo: https://github.com/AKHIL-ALAL/greenthumb

## Project summary

GreenThumb is a small single-page React app (Vite) that sells six houseplants. It demonstrates basic e-commerce flows using Redux for state management: product listing with categories, add-to-cart, cart management (increase/decrease/delete), and a checkout placeholder that clears the cart.

## Features (mapped to rubric)

- **GitHub public repository**: https://github.com/AKHIL-ALAL/greenthumb
- **Redux files & logic**: `src/redux/cartSlice.js`, `src/redux/store.js`
- **Landing page**
  - Background image (hero)
  - Company name: _GreenThumb_
  - Paragraph about the company
  - "Get Started" button linking to `/products`
- **Product listing page**
  - 6 unique houseplants (thumbnail, name, price)
  - Grouped into 3+ categories with filter buttons
  - Add to Cart button per product:
    - increments cart badge
    - disables after adding
    - adds correct product to Redux cart
- **Header**
  - Appears on every page
  - Cart icon with numeric badge showing total items
  - Navigation to Products and Cart
- **Shopping cart page**
  - Shows total number of plants
  - Shows total cost
  - Each cart item shows thumbnail, name, unit price
  - Increase / Decrease / Delete actions (update Redux and totals)
  - Checkout button (displays "Coming Soon" and clears cart)
  - Continue shopping link to products

## How to run locally

1. Clone repo:
   ```bash
   git clone https://github.com/AKHIL-ALAL/greenthumb.git
   cd greenthumb
   ```

````

2. Install:

   ```bash
   npm install
   ```

3. Start dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173)
````
