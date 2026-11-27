# NEXUS-COMMERCE

An e-commerce storefront with a built-in Mini CRM dashboard, built with React, Vite, JavaScript and CSS. It is my project for the **GDGoC Beyond Prompting Capstone**.

- **Live demo:** [https://nexus-commerce-kwsu.vercel.app](https://nexus-commerce-kwsu.vercel.app)
- **GitHub:** [https://github.com/ahmadyaseen08/nexus-commerce](https://github.com/ahmadyaseen08/nexus-commerce)
- **Author:** Ahmad Yaseen
- **Project:** GDGoC Beyond Prompting Capstone

## Overview

NEXUS-COMMERCE has two parts that share one set of data:

- **Storefront** (`/`): Customers browse products, add them to a cart, check out and send questions through a contact form.
- **CRM dashboard** (`/admin`): The shop owner manages orders, customers and inquiries, updates order statuses and keeps notes on customers.

There is no backend. Everything is stored in the browser using `localStorage`, and the two parts stay in sync through a small service layer.

## Problem Statement

Small online businesses often manage their products, orders and customer information in separate places. This makes it harder to track purchases, monitor stock and respond to customer inquiries efficiently. NEXUS-COMMERCE addresses this by combining an e-commerce storefront with a lightweight CRM dashboard. Both parts work from the same data, so order information, inventory and customer records always stay in sync.

## Features

### Storefront

- Home page with hero banner, featured products and category links
- Shop page with search, category filter and sorting
- Product detail page with stock status and quantity selector
- Cart with quantity changes, free-shipping hint and live item count
- Checkout with form validation, order creation and confirmation page
- Contact form that saves inquiries for the shop owner
- 404 page, error recovery screen and a warning if the browser blocks storage

### CRM Dashboard (Demo Login Required)

- Dashboard with revenue, order, customer, low-stock and new-inquiry cards
- Orders list with search, status filter, status updates and order details
- Customers list with search, a profile page and editable internal notes
- Inquiries list with status updates and internal reply notes
- Read-only products list showing live stock
- "Reset demo data" button

### Business Rules

- Free shipping on orders of $100 or more, otherwise $7.99
- Customers are matched by email (not case sensitive) at checkout
- Stock goes down when an order is placed
- Cancelling an order puts the stock back and removes it from the customer's totals. Reopening it reverses this, and is refused if stock is too low
- A customer becomes VIP once their total spend reaches $500

## Technology Stack

| Area | Choice |
|------|--------|
| UI library | React 18 |
| Build tool | Vite 5 |
| Routing | React Router 6 |
| Language | JavaScript (ES modules) |
| Styling | Plain CSS with custom properties (no UI framework) |
| Data storage | Browser `localStorage` (no backend, no database) |
| Images | Original SVG illustrations stored in `public/images/` |
| Hosting | Vercel |

Only three runtime dependencies and two development dependencies are used. See `package.json`.

## Screenshots

All 16 screenshots are available in the [`screenshots/`](screenshots/) folder. They cover the storefront, the CRM dashboard and the mobile views. The full list of screens and file names is in [`screenshots/README.md`](screenshots/README.md).

## Installation and Run

You need [Node.js](https://nodejs.org) version 18 or newer. Check with:

```bash
node -v
```

Clone the repository:

```bash
git clone https://github.com/ahmadyaseen08/nexus-commerce.git
cd nexus-commerce
```

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

Other commands:

```bash
npm run build
npm run preview
```

- `npm run build` creates the production build in the `dist/` folder.
- `npm run preview` serves the production build locally to check it.

## Demo Admin Login

Open `/admin` (or click "Staff login" in the footer).

| Username | Password |
|----------|----------|
| `admin` | `nexus123` |

This is a **demo login only**. It is stored in `src/constants/index.js`, which anyone can read in the browser. It protects nothing real, and there are no other accounts, API keys or secrets in this project. Do not reuse this password anywhere else.

## Architecture and Data Persistence

### Layers

```text
Pages and components
        | use hooks
Hooks (useCart, useCheckout, useAdminActions, useSubmitInquiry)
        | call
Context providers (StoreContext, CrmContext, AuthContext)
        | read and write through
Services (productService, orderService, customerService, inquiryService, cartService)
        | all browser storage access goes through
services/storage.js -> localStorage
```

Components never touch `localStorage` directly. Only `services/storage.js` does, so the storage method could be replaced later (for example by a real API) without rewriting the pages.

### Folder Structure

```text
src/
  components/   ui/ (shared), store/ (storefront), admin/ (dashboard)
  constants/    storage keys, statuses, shipping and VIP rules, demo login
  context/      StoreContext, CrmContext, AuthContext
  hooks/        useCart, useCheckout, useAdminActions, useSubmitInquiry, ...
  layouts/      StoreLayout, AdminLayout
  pages/        store/ and admin/ pages, NotFoundPage
  routes/       AppRoutes, ProtectedRoute
  services/     storage, entity services, seed data
  styles/       variables, reset, global, utilities
  utils/        formatters, validators, id helpers
public/images/  hero.svg and products/*.svg
```

### What Is Stored (localStorage Keys)

| Key | Content |
|-----|---------|
| `nexus_products` | Product list, including stock |
| `nexus_customers` | Customers with order count and total spent |
| `nexus_orders` | Orders, with item names and prices copied at purchase time |
| `nexus_inquiries` | Contact-form messages and reply notes |
| `nexus_cart` | Cart lines (`productId` and `quantity`) |
| `nexus_auth` | Demo admin login flag |
| `nexus_version` | Seed-data version |

### Data Model

- **Product:** id, name, slug, description, price, category, image, stock, status, featured, createdAt, updatedAt
- **Customer:** id, name, email, phone, address, totalOrders, totalSpent, status (`new`, `active`, `vip`), notes, createdAt
- **Order:** id, customerId, items (snapshot), subtotal, shipping, total, status (`pending`, `processing`, `shipped`, `delivered`, `cancelled`), shippingAddress, createdAt, updatedAt
- **Inquiry:** id, customerId (or null), name, email, subject, message, status (`new`, `in-progress`, `resolved`), replyNotes, createdAt

### How the Storefront and CRM Stay in Sync

- **Same tab:** An action calls a service, which saves to `localStorage`. The hook then asks the contexts to `refresh()`, which re-reads the data into React state, so every page in that tab updates.
- **Other tabs:** The browser fires a `storage` event in the other tabs when data changes. `services/storage.js` listens for it, and each context reloads its data. For example, an order placed in one tab appears on the dashboard open in another.

### Safe Saving

Actions that change several things at once (placing an order, cancelling an order) save everything together. If one save fails, for example because storage is full, the earlier saves are undone, so the data is never left half updated.

### Demo Data

On the first load the app saves fictional demo data (8 products, 5 customers, 6 orders, 4 inquiries). Changing `DATA_VERSION` in `src/constants/index.js` re-seeds the data on the next load. The dashboard's **Reset demo data** button restores it at any time and keeps your cart and login.

### Limitations

- Data lives in one browser on one device. Visitors do not see each other's data, and clearing the browser data removes it.
- The admin login is a demo and gives no real security.
- `localStorage` holds about 5 MB, which is plenty for demo data.
- No real payments are taken.

## Images

All product images and the hero banner are original vector (SVG) illustrations made for this project, so there are no copyright or hotlinking problems and they always load. Each product's image is `public/images/products/<slug>.svg`.

To use your own photos instead: put them in `public/images/products/` with the same file names but a `.jpg` ending, change `.svg` to `.jpg` in the `productImage` line in `src/services/seedData.js`, and increase `DATA_VERSION` by one in `src/constants/index.js`. Only use photos you have permission to use (for example, ones with a free licence) and credit them if required.

## Deployment

**Status: DEPLOYED**

NEXUS-COMMERCE is deployed on Vercel and is publicly accessible.

**Live demo:** [https://nexus-commerce-kwsu.vercel.app](https://nexus-commerce-kwsu.vercel.app)

The project includes configuration for React Router on Vercel (`vercel.json`) and Netlify (`netlify.toml` and `public/_redirects`), allowing direct access and page refreshes on routes such as `/shop` and `/admin`.

Step-by-step deployment instructions are available in [`docs/deployment.md`](docs/deployment.md).

## Project Documentation

- [`docs/testing.md`](docs/testing.md): Tests, results and what is not tested yet
- [`docs/context-engineering.md`](docs/context-engineering.md): How project context shaped the prompts and code
- [`docs/deployment.md`](docs/deployment.md): Deploying to Vercel or Netlify
- [`docs/github-publishing.md`](docs/github-publishing.md): Publishing the repository
- [`prompts/INDEX.md`](prompts/INDEX.md): The prompts used during development

## Use of AI

This project was developed with an AI assistant (Claude) in a step-by-step conversation, one phase at a time. The prompts I used, what they produced and how each result was checked are documented in [`prompts/`](prompts/INDEX.md).
