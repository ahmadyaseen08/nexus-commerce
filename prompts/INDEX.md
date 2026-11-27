# Prompt documentation index

This folder records the prompts used to build NEXUS-COMMERCE with an AI
assistant (Claude), one phase at a time.

## How these files were made

- The prompts are copied **word for word** from the conversation.
- The AI's answers are **summarised**, not copied in full. Numbers and test
  results are the ones that appeared in the conversation.
- Each file has the same sections: the prompt, context supplied, what the AI
  produced, iterations, implementation mapping (which files) and verification
  (what was actually checked, and by whom).
- Only prompts from this conversation are included. If you used other prompts
  elsewhere, add them here yourself.
- The student's own browser test results are not recorded in the conversation,
  so they are not in these files. They belong in `docs/testing.md`.

## Prompts

| # | File | Prompt (short) | Purpose | Main result | Verification status |
|---|------|----------------|---------|-------------|---------------------|
| 1 | [01-phase1-planning.md](01-phase1-planning.md) | "...ONLY work on Phase 1: Planning..." | Architecture, folders, phases, data model, sync plan, UI direction | Written plan, no code | Reviewed and approved by the student |
| 2 | [02-phase2-setup.md](02-phase2-setup.md) | "Phase 1 approved with the following adjustments..." | Project setup and foundation | Vite project, routing, layouts, CSS base, storage service, seed data | Seed data run in Node; JSX not compiled at this step |
| 3-4 | [03-questions-after-phase2.md](03-questions-after-phase2.md) | "why this zip is so small", "now what i will do" | Questions about the output | Explanations only | Not applicable |
| 5 | [04-phase3-storefront.md](04-phase3-storefront.md) | "Start Phase 3" | Home, shop, product detail, cart | Storefront core | esbuild bundle passed; no AI browser test |
| 6 | [05-phase4-checkout.md](05-phase4-checkout.md) | "Start 4" | Checkout, orders, customers, stock | `placeOrder` and success page | 12 of 12 logic checks passed |
| 7 | [06-phase5-crm.md](06-phase5-crm.md) | "Start 5" | CRM dashboard | Dashboard, orders, customers, read-only products | 14 of 14 logic checks passed. One wrong number corrected later |
| 8 | [07-phase6-inquiries-polish.md](07-phase6-inquiries-polish.md) | "Start Phase 6" | Inquiries, error states, responsive pass | Contact form, inquiry admin, error screens | 13 of 13 logic checks passed |
| 9-10 | [08-phase7-question.md](08-phase7-question.md) | "ive checked bugs side by side why 7 is required", "start 7" | Scope discussion | Phase 7 declared optional | Contrast check: 1 pair failing |
| 11 | [09-final-submission-prep.md](09-final-submission-prep.md) | "My Nexus Commerce project is already built..." | Final submission requirements | Images, README, docs, deploy config | Build and deployment **not verified**; see file |

## Where each prompt shows up in the project

| Phase | Plan row | Main folders |
|-------|----------|--------------|
| 2 Setup | Foundation | `src/routes`, `src/layouts`, `src/context`, `src/services`, `src/styles` |
| 3 Storefront | Storefront core | `src/pages/store`, `src/components/store`, `src/hooks/useCart.js` |
| 4 Checkout | Checkout and orders | `src/services/orderService.js`, `src/hooks/useCheckout.js` |
| 5 CRM | CRM dashboard | `src/pages/admin`, `src/components/admin`, `src/hooks/useAdminActions.js` |
| 6 Polish | Inquiries and polish | `ContactPage`, `InquiriesPage`, `ErrorBoundary`, `NotFoundPage` |
| Final | Submission | `public/images`, `README.md`, `docs`, `prompts`, deploy config |

See also [`../docs/context-engineering.md`](../docs/context-engineering.md) and
[`../docs/testing.md`](../docs/testing.md).
