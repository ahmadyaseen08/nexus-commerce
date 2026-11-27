# Prompt 1: Phase 1 planning

## Prompt (verbatim)

```text
I am building an e-commerce website with a Mini CRM Dashboard called NEXUS-COMMERCE for my GDGoC Beyond Prompting Capstone.
I want to develop this project step by step using React, Vite, JavaScript and CSS.
For now, ONLY work on Phase 1: Planning.
Please provide:

1. Recommended project architecture.
2. Complete folder and file structure.
3. Main features divided into development phases.
4. Data model for products, customers, orders and inquiries.
5. How the storefront and CRM will share data using localStorage.
6. Recommended UI design direction.

Keep the response concise and practical. Do not generate any code yet. Do not implement future phases.
```

## Context supplied

- Project name and purpose (NEXUS-COMMERCE, storefront plus Mini CRM) and the course it is for.
- Fixed technology stack: React, Vite, JavaScript, CSS.
- Working method: step by step, one phase at a time.
- Hard limits: Phase 1 only, no code.
- Six numbered deliverables.

## What the AI produced (summary)

- Architecture: one React app with two areas (storefront and `/admin`), React Router, global state with Context, a service layer around `localStorage`, and a simple demo admin login.
- Folder and file structure for the whole project.
- A seven-phase plan: 1 Planning, 2 Setup, 3 Storefront core, 4 Checkout and orders, 5 CRM dashboard, 6 Inquiries and polish, 7 Testing and delivery.
- Data models for products, customers, orders and inquiries.
- A `localStorage` key list and the data flow between storefront and CRM.
- UI direction: navy and blue palette, Inter font, light storefront, dark-sidebar dashboard.

## Iterations

None in this turn. The student reviewed the plan and approved it with six adjustments in the next prompt (`02-phase2-setup.md`).

## Implementation mapping

No code was written. The plan was followed in later phases, with these differences:

| In the plan | What happened |
|-------------|---------------|
| Context API with `useReducer` | Contexts use `useState` and `useCallback`; `useReducer` was not needed |
| Product CRUD in Phase 5, charts in Phase 6 | Excluded by the student (prompt 2). Products are read-only and there are no charts |
| Phase 7: testing and delivery | The student questioned it (prompts 9 and 10). Only the parts needed for submission were done (prompt 11) |

## Verification

Human review only. The student read the plan and approved it with changes.
