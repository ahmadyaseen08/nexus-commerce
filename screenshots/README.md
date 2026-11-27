# Screenshots to capture

This folder is empty on purpose. Screenshots must be taken by you from the
running website, so they show your real work. Save each file here using the
exact file name in the table, because the main README links to these names.

## Before you start

1. Run the app: `npm run dev` and open the address it prints.
2. Start from clean demo data: log in at `/admin`, click **Reset demo data** on
   the dashboard (or delete the `nexus_*` keys in DevTools, then reload).
3. Use a normal desktop window (about 1280 px wide) for the desktop shots.
4. For mobile shots: press F12, click the device toolbar icon, choose a phone
   (for example 390 px wide) and take the screenshot there.
5. Use only the fictional demo data. Do not type real names, emails or phone
   numbers into the forms.

## The screens

| # | File name | Page | What to show |
|---|-----------|------|--------------|
| 1 | `01-home.png` | `/` | Hero image, featured products, category tiles |
| 2 | `02-shop.png` | `/shop` | Product grid with a category chip selected (for example Audio) |
| 3 | `03-product-detail.png` | `/product/pulse-wireless-headphones` | Image, price, stock badge, quantity and Add to cart |
| 4 | `04-cart.png` | `/cart` | 2 or 3 items and the order summary |
| 5 | `05-checkout.png` | `/checkout` | The form filled with fictional details |
| 6 | `06-order-success.png` | `/order-success?order=...` | The confirmation after placing an order |
| 7 | `07-contact.png` | `/contact` | The contact form (a validation error visible is a nice touch) |
| 8 | `08-admin-login.png` | `/admin/login` | The login page (do not type the password into the screenshot) |
| 9 | `09-admin-dashboard.png` | `/admin` | Stat cards, recent orders, low stock list |
| 10 | `10-admin-orders.png` | `/admin/orders` | One order expanded with the status dropdown visible |
| 11 | `11-admin-customers.png` | `/admin/customers` | Customer list |
| 12 | `12-customer-profile.png` | `/admin/customers/cust_001` | Contact details, notes, orders |
| 13 | `13-admin-inquiries.png` | `/admin/inquiries` | Inquiry list with one expanded |
| 14 | `14-mobile-home.png` | `/` on a phone width | Hero and navbar on mobile |
| 15 | `15-mobile-shop.png` | `/shop` on a phone width | Single-column product grid |
| 16 | `16-mobile-admin-menu.png` | `/admin` on a phone width | Sidebar drawer open (tap the menu button) |

## After capturing

- Open the main `README.md` and check that every image appears in the
  Screenshots section.
- Keep each file under about 1 MB (PNG is fine).
- If you skip a screenshot, delete its line from the README so GitHub does not
  show a broken image.
