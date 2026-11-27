# Context engineering examples

"Context engineering" means deciding what information and constraints the AI
gets, so its answers fit the real project. These three examples come from this
project's actual conversation, data and code.

## Example 1: Constraints as context ("constraint-first" prompting)

**Context supplied.** After the planning phase, the prompt that approved the
plan also listed six rules (see `prompts/02-phase2-setup.md`):

1. Keep the proposed architecture and stack.
2. Prioritize required capstone features over optional ones.
3. Keep authentication simple.
4. No product CRUD or advanced analytics yet.
5. Use React Context and a service layer for shared data.
6. Same-tab updates through React state, cross-tab updates through the `storage` event.

Later prompts could then be very short ("Start Phase 3", "Start 4") because the
rules were already in the conversation. The prompts also said what **not** to
do ("Do not implement future phases", "Do not regenerate files that already
exist unnecessarily").

**How it was implemented.**

| Rule | Where it shows up in the code |
|------|-------------------------------|
| 3. Simple authentication | `AuthContext.jsx` stores one flag in `localStorage`. The demo login is a constant in `constants/index.js`. `ProtectedRoute.jsx` redirects when the flag is missing. No tokens, hashing or sessions |
| 4. No product CRUD or analytics | `ProductsPage.jsx` is a read-only table. The dashboard shows counts only. No chart library is installed |
| 5. Context and service layer | The three context files import from `services/`. Pages and components never call `localStorage` |
| 6. Two kinds of sync | `storage.js` has one `subscribe()` function listening to the browser `storage` event (cross-tab). Both contexts expose `refresh()`, which the hooks `useCheckout` and `useAdminActions` call after a service write (same tab) |

**How it was verified** (searches run on the final code):

- `localStorage.` appears nowhere in `src/` outside `services/storage.js`
  (one comment in `AuthContext.jsx` mentions the word).
- `addEventListener('storage'` appears exactly once, in `services/storage.js`.
- No product create, update or delete functions exist, and no chart library is
  in the source or in `package.json`.
- The logic tests described in `docs/testing.md` section 3 exercise the services.

**Honest note.** The Phase 1 plan suggested Context with `useReducer`. The code
uses `useState` and `useCallback` instead. The rule "Context plus service
layer" was followed; `useReducer` was not needed.

## Example 2: Business rules as shared constants and derived seed data

**Context supplied.** The project's own rules, which the AI had to keep
consistent in several places: free shipping from $100, otherwise $7.99; cancelled
orders do not count toward a customer's totals; a customer is VIP from $500.

**How it was implemented.**

- The numbers live once in `src/constants/index.js`
  (`FREE_SHIPPING_THRESHOLD`, `FLAT_SHIPPING`, `VIP_SPEND_THRESHOLD`).
- `seedData.js` does not contain hard-coded totals. It calculates each order's
  subtotal, shipping and total from the product prices, then calculates each
  customer's order count and total spent from those orders, skipping cancelled
  ones.
- The cart (`useCart.js`), checkout (`orderService.placeOrder`) and order
  cancellation (`orderService.updateStatus`) use the same constants and the same
  "cancelled orders are excluded" rule, so demo data and live behaviour agree.

**How it was verified.** The seed data was run and its output compared with
hand calculations:

| Order | Status | Subtotal | Shipping | Total |
|-------|--------|---------:|---------:|------:|
| ord_1001 | delivered | 124.98 | 0 | 124.98 |
| ord_1002 | shipped | 329.00 | 0 | 329.00 |
| ord_1003 | processing | 128.98 | 0 | 128.98 |
| ord_1004 | pending | 59.99 | 7.99 | 67.98 |
| ord_1005 | delivered | 74.50 | 7.99 | 82.49 |
| ord_1006 | cancelled | 69.98 | 7.99 | 77.97 |

| Customer | Orders counted | Total spent |
|----------|---------------:|------------:|
| cust_001 | 2 | 207.47 |
| cust_002 | 1 | 329.00 |
| cust_003 | 1 | 128.98 |
| cust_004 | 1 | 67.98 |
| cust_005 (only a cancelled order) | 0 | 0.00 |

Revenue excluding the cancelled order is 124.98 + 329.00 + 128.98 + 67.98 +
82.49 = **733.43**. Later automated checks also confirmed: 2 Pulse headphones
plus 1 Flux hub = $214.97 with free shipping; a second small order added $7.99
shipping and brought that customer's total to $262.95; cancelling `ord_1002`
returned that customer to 0 orders and $0, and reopening restored 1 order and
$329.

**What this example caught.** Recomputing the totals while preparing these
documents showed that an earlier AI message gave the dashboard revenue as
$732.40. The seed data was right ($733.43); the message was wrong. Using
computed values as a reference is how that mistake was found.

## Example 3: Telling the AI what the environment can and cannot check

**Context.** During development, the AI worked in a sandbox without browser access and later without internet access. Each phase prompt asked for verification steps, and each answer had to distinguish between checks the AI could perform and checks that required the student's computer or accounts.

**How it was implemented.**

| Verification area | What was done |
|---|---|
| Bundle and source checks | esbuild bundle, undefined-variable scan and import checks |
| Logic testing | Tests against simulated `localStorage` |
| Accessibility | Colour contrast calculations |
| Dependency installation | AI sandbox attempt failed because internet access was unavailable |
| Production build | Could not run in the AI sandbox because Vite was not installed |
| Images | Original SVG illustrations were created and checked |
| Browser testing | Left for the student to perform |
| Deployment | Completed later by the student using Vercel |

**Student verification.** The student later completed the following steps on their own computer:

| Task | Result |
|---|---|
| `npm install` | Completed successfully |
| `npm run build` | Passed |
| `npm run preview` | Ran successfully |
| GitHub publishing | Completed |
| Vercel deployment | Successfully deployed |
| Live website checks | Homepage, Shop, Product Detail and basic cart operations confirmed |

**Project links:**

- GitHub: https://github.com/ahmadyaseen08/nexus-commerce
- Live website: https://nexus-commerce-kwsu.vercel.app

**How it was verified.** The final results were recorded in `docs/testing.md` and `docs/deployment.md`. These documents separate automated sandbox checks, local build verification, confirmed browser tests and remaining unverified tests.

**Key lesson.** An AI should not claim that a task passed simply because it generated the code. Verification results should identify the environment, the actual test performed and who performed it.
