# Prompt 7: Phase 5, CRM dashboard

## Prompt (verbatim)

```text
Start 5
```

## Context supplied

The plan's Phase 5 row, and the student's earlier rule: no product CRUD and no advanced analytics yet. The AI's Phase 4 message had also promised that product CRUD would stay out.

## What the AI produced (summary)

- Dashboard: five stat cards, recent orders, low-stock list, and a "Reset demo data" button.
- Orders page: search, status filter, status dropdown per order, expandable details.
- Customers page and a profile page with editable internal notes.
- Products page in **read-only** form, so stock changes can be seen.
- `orderService.updateStatus`: cancelling puts stock back and removes the order from the customer's totals; reopening does the reverse and is refused if stock is too low.
- `useAdminActions` hook; shared components `StatCard`, `DataTable`, `OrderStatusSelect`, `StatusBadge`.

Decisions made by the AI beyond the prompt: editable customer notes, and the stock and totals rule for cancelling. Both were stated in its summary.

## Iterations

- **A correction found later.** The AI's summary said the dashboard revenue on fresh demo data would be $732.40. While preparing the final documents it recomputed the seed data and found the correct value is **$733.43**. The code was right; the message was wrong. See `docs/testing.md`.

## Implementation mapping

`src/pages/admin/DashboardPage.jsx`, `OrdersPage.jsx`, `CustomersPage.jsx`, `CustomerDetailPage.jsx`, `ProductsPage.jsx`, `AdminPages.css`; `src/components/admin/*`; `src/hooks/useAdminActions.js`; `src/services/orderService.js` (`updateStatus`) and `customerService.js` (`updateNotes`); route for `/admin/customers/:id`.

## Verification

- esbuild bundle: no errors.
- Logic tests: **14 of 14 passed**: cancel (stock 12 to 13, customer 1 order and $329 to 0 and $0), reopen (back to 12, 1 and $329), an ordinary status change leaves stock alone, reopen refused when stock is low, invalid status or order refused, undo when a save fails, notes saved, reset restores data but keeps the cart and login, and the Phase 4 checkout still worked.
- Not tested in a browser by the AI.
