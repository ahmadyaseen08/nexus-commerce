# Testing documentation

Prepared 27 November 2026.

**How to read this file.** It keeps three kinds of evidence apart:

1. **Browser tests done by the student.** Only the student can run these, so the
   results column is left for you to fill in. Nothing in section 2 has been
   filled in by the AI.
2. **Automated checks the AI ran in its own sandbox.** These are real results,
   but the sandbox has no browser (section 3).
3. **Things nobody has verified yet** (sections 4 and 5).

## 1. Status at a glance

| Area | Status |
|------|--------|
| Browser testing by the student | The student reports testing the app in their own browser. The individual tests and outcomes were not shared with the AI. **Fill in section 2.** |
| Automated logic checks (AI sandbox) | Passed: 39 checks across checkout, order status, notes, inquiries and validators (section 3) |
| Production build (`npm run build`) | **NOT VERIFIED.** It could not be run in the AI's environment (section 4) |
| Deployment | **NOT DONE** (see `docs/deployment.md`) |
| Screenshots | **NOT CAPTURED yet** (see `screenshots/README.md`) |

## 2. Manual browser tests (student to complete)

**Setup.** Run `npm run dev`. Start from clean demo data: log in at `/admin`
and click **Reset demo data**. The "Expected" column assumes untouched seed data
(8 products, 5 customers, 6 orders, 4 inquiries). Tests that change data are
written so you can run them in order.

For each test write **Pass** or **Fail**, the date, and a short note about
anything unexpected. Only record what you actually did and saw. Leave a test
blank if you did not run it.

### Storefront

| ID | Test | Expected | Result | Date | Notes |
|----|------|----------|--------|------|-------|
| S1 | Open `/` | Hero image, 3 featured products (Pulse Wireless Headphones, Vertex 27-inch 4K Monitor, Echo Mini Bluetooth Speaker), 4 category tiles: Audio 2, Accessories 3, Displays 1, Home Office 2 | | | |
| S2 | Look at all product cards in `/shop` | All 8 products show their own image, with no broken-image icons | | | |
| S3 | Search "keyboard" in `/shop` | 1 product (Orbit Mechanical Keyboard) | | | |
| S4 | Click the Audio category | 2 products | | | |
| S5 | Sort by "Price: low to high" | First is Zenith Laptop Stand ($29.99), last is Vertex monitor ($329.00) | | | |
| S6 | Open Zenith Laptop Stand | "Out of stock" badge and a disabled button | | | |
| S7 | Add Vertex monitor to the cart and keep pressing + | Quantity stops at 12 | | | |
| S8 | Add an item, then refresh the page | Cart badge and cart contents are still there | | | |
| S9 | Cart with only Flux USB-C Hub ($34.99) | Shipping $7.99, total $42.98, free-shipping hint shown | | | |
| S10 | Cart with Pulse headphones and Flux hub | Subtotal $124.98, shipping Free | | | |
| S11 | Submit an empty checkout form | 6 error messages, focus moves to Full name | | | |
| S12 | Place an order with a new email | Success page shows order `ord_1007`, cart empty, product stock reduced by the quantity bought | | | |
| S13 | Place another order using the same email in different capitalization | No new customer is created (customer count unchanged) | | | |
| S14 | Submit an empty contact form, then a valid one | 4 errors first, then "Message sent" | | | |
| S15 | Open `/does-not-exist` | "Page not found" page with links home and to the shop | | | |

### Admin

| ID | Test | Expected | Result | Date | Notes |
|----|------|----------|--------|------|-------|
| A1 | Open `/admin` while logged out | Redirected to `/admin/login`. A wrong password shows an error. `admin` / `nexus123` logs in | | | |
| A2 | Dashboard on fresh demo data | Revenue $733.43, Orders 6 (1 pending), Customers 5 (1 VIP), Low stock 1, New inquiries 2 | | | |
| A3 | Orders page | Filter "Cancelled" shows 1 order. Search "Sofia" shows 1. "View" on `ord_1003` expands its details | | | |
| A4 | Cancel `ord_1002`, then set it back to Shipped | While cancelled: Vertex stock goes 12 to 13 in Products and Daniel Brooks shows 0 orders and $0. After reverting: 12, 1 order, $329 | | | |
| A5 | Customer profile: type a note, save, refresh | Note is still there | | | |
| A6 | Inquiries: change a status, add reply notes, refresh | Both persist. The sidebar badge shows the number of new inquiries (2 on fresh data) | | | |
| A7 | Click "Reset demo data" and confirm | Data returns to the starting values and you stay logged in | | | |

### Syncing between tabs

| ID | Test | Expected | Result | Date | Notes |
|----|------|----------|--------|------|-------|
| X1 | Open the shop in two tabs. Add to cart in tab A | Cart badge in tab B updates without a refresh | | | |
| X2 | Open `/admin/inquiries` in tab A. Send a contact message in tab B | The list and the sidebar badge update in tab A without a refresh | | | |

### Mobile and accessibility

| ID | Test | Expected | Result | Date | Notes |
|----|------|----------|--------|------|-------|
| M1 | Phone width (about 360 to 390 px): home, shop, cart, checkout | Navbar wraps onto two rows, product grid is one column, nothing needs sideways scrolling, hero image fits | | | |
| M2 | Phone width in admin | Menu button opens the drawer, Escape closes it, wide tables scroll sideways inside their card | | | |
| K1 | Press Tab once on a freshly loaded page | First focus stop is a "Skip to content" link | | | |
| E1 | Optional: in the console run `localStorage.setItem('nexus_orders','"broken"')`, reload `/admin` | A recovery screen with "Reload page" and "Reset demo data" instead of a blank page | | | |

## 3. Automated checks run by the AI (no browser)

These ran in the AI's sandbox during development. The small test scripts were
temporary and were **not saved in this repository**, so you cannot re-run them.
They are listed so you know what was checked, not as a replacement for section 2.

| Check | Result |
|-------|--------|
| Phase 4 logic: placing an order (new customer, returning customer, totals, free shipping, stock reduced, cart cleared, refused when stock is short or the cart is empty, undo when a save fails) | 12 of 12 passed |
| Phase 5 logic: cancel and reopen orders, stock and customer totals, refused reopen when stock is low, unknown status or order, undo when a save fails, customer notes, reset keeps cart and login | 14 of 14 passed |
| Phase 6 logic: creating inquiries and linking them to customers, status and notes updates, failed saves, form validators, storage availability check | 13 of 13 passed |
| Whole-app bundle with esbuild (checks syntax and that every import exists). Last run after adding the images: completed with no errors or warnings | Passed. **This is not the Vite production build** |
| Undefined-variable scan of the source (TypeScript in JS-check mode) | No undefined names reported |
| Every import resolves on a case-sensitive file system (matters for Vercel and Netlify, which run on Linux) | Passed (the esbuild bundle ran on Linux) |
| All 8 product image paths in the seed data point to files that exist; hero image exists; all 9 SVG files are valid XML | Passed |
| Colour contrast (WCAG AA, 4.5:1) on 16 text and background pairs | 15 passed, **1 failed** (see section 6) |
| Secret scan of the project for API keys, tokens and passwords | Only the demo admin credential (intentional) and the login form code were found. No `.env` file exists |

## 4. Production build

**Not verified.** The AI's environment has no internet access, so the packages
could not be installed. Actual commands and results:

```
$ npm install
npm error code ENOTFOUND
npm error network request to https://registry.npmjs.org/@vitejs%2fplugin-react failed,
reason: getaddrinfo ENOTFOUND registry.npmjs.org

$ npm run build
> vite build
sh: 1: vite: not found          (exit code 127)
```

Both failures are because the packages are not installed in that environment,
not because of a problem found in the code. The project has still never been
built by Vite anywhere.

**You must run this on your computer:**

```bash
npm install
npm run build
npm run preview
```

Record the result honestly:

| Date | Node version (`node -v`) | `npm run build` result | Notes or error message |
|------|--------------------------|------------------------|------------------------|
| | | | |

If the build fails, copy the full error message and fix it before submitting.

## 5. Not tested yet

- `npm run build` and `npm run preview` (section 4)
- Deployment and the React Router fallback on a live host
- Any test in browsers other than the one you used (Chrome, Edge, Firefox, Safari), and on a real phone
- Screen reader behaviour (the accessibility work was never tried with a screen reader)
- Very small screens (under 360 px) and landscape phones
- Behaviour when `localStorage` is full or blocked, in a real browser
- Large amounts of data (the app was only exercised with the demo data)
- No automated tests are included in the repository

## 6. Known findings and corrections

- **Low colour contrast (not fixed).** White text on the blue `#3b82f6` measures
  3.68:1; AA needs 4.5:1. It affects primary buttons, the active admin menu item
  and the badges on the cart and the inquiries menu. Using the darker blue
  `#2563eb` (5.17:1) would fix it. It was left as is because it was outside the
  requested scope.
- **Correction to an earlier AI message.** In the Phase 5 summary the AI said the
  dashboard revenue on fresh data would be $732.40. The correct value, from
  recomputing the seed data, is **$733.43** (orders 1001 to 1005; the cancelled
  order 1006 is excluded). Section 2 uses the correct value.
- **Seed-data reset.** The data version was increased from 2 to 3 when the images
  were added, so the first load after updating resets the demo data in your
  browser once.
