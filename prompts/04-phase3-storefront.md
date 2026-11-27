# Prompt 5: Phase 3, storefront core

## Prompt (verbatim)

```text
Start Phase 3
```

## Context supplied

The short prompt relied on context already in the conversation: the plan's Phase 3 row (home, shop with search/filter/sort, product detail, cart), the six standing rules, and the Phase 2 code.

## What the AI produced (summary)

- Home page (hero, featured products, category links), shop page (debounced search, category chips, sorting, empty state), product detail page, cart page.
- Cart logic in `StoreContext` (add, remove, change quantity, clear) with a stock limit, saved through a new `cartService`.
- `useCart` hook that joins cart lines with live product data and computes subtotal, shipping and total.
- Components: `ProductCard`, `AddToCartButton`, `FilterBar`, `SearchBar`, `CartItem`, `QuantityStepper`, `Badge`, `EmptyState`.
- Cart item-count badge in the navbar.
- Four category illustrations, and a data-version bump from 1 to 2 so existing browsers would pick up the images.

## Iterations

None requested. The shop category is kept in the URL so category links from the home page work.

## Implementation mapping

`src/pages/store/HomePage.jsx`, `ShopPage.jsx`, `ProductDetailPage.jsx`, `CartPage.jsx`; `src/context/StoreContext.jsx`; `src/hooks/useCart.js`, `useDebounce.js`; `src/services/cartService.js`; `src/components/store/*`; `src/components/ui/*`.

The category illustrations were later replaced by per-product images (prompt 11).

## Verification

- The AI reported that the whole app bundled with esbuild without errors.
- The AI did **not** test in a browser. It gave a six-step browser checklist for the student.
- The student's own browser results are not recorded in this conversation.
