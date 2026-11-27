# Prompt 6: Phase 4, checkout and orders

## Prompt (verbatim)

```text
Start 4
```

## Context supplied

The plan's Phase 4 row (checkout form, order creation, create or update the customer, reduce stock, success page), the rule that same-tab updates use React state and other tabs use the `storage` event, and the existing cart and services.

## What the AI produced (summary)

- `orderService.placeOrder`: checks stock, calculates totals with the shared shipping rule, finds the customer by email (not case sensitive) or creates one, saves the order, reduces stock and clears the cart. If any save fails, earlier saves are undone.
- Customer status rules: new, active when a returning customer orders, vip from $500 total spend.
- `useCheckout` hook, plus a `refresh()` function added to both contexts so the same tab updates through React state.
- Checkout page with validation, and an order confirmation page at `/order-success?order=ID`.

## Iterations

None requested.

## Implementation mapping

`src/services/orderService.js`, `src/hooks/useCheckout.js`, `src/pages/store/CheckoutPage.jsx`, `OrderSuccessPage.jsx`, `src/context/StoreContext.jsx` and `CrmContext.jsx` (added `refresh`), `src/utils/validators.js`, `src/utils/id.js`, `src/constants/index.js`.

## Verification

- esbuild bundle: no errors.
- Logic tests against a simulated `localStorage`: **12 of 12 passed**. They covered a new customer, order id `ord_1007`, totals of $214.97 with free shipping, stock 42 to 40 and 85 to 84, cart cleared, a returning customer reused, shipping $7.99 on a small order, nothing written when stock is short, out-of-stock and empty-cart refusals, and undo when a save fails.
- Not tested in a browser by the AI.
