# Prompt 2: Phase 1 approval and Phase 2 setup

## Prompt (verbatim)

```text
Phase 1 approved with the following adjustments:

1. Keep the proposed architecture and technology stack.
2. Prioritize the required capstone features over optional features.
3. Keep authentication simple; do not spend time building complex authentication.
4. Do not implement product CRUD or advanced analytics yet.
5. Use React Context and a service layer for shared data.
6. Ensure same-tab updates happen through React state and cross-tab updates use the storage event.

Now start Phase 2: Project Setup and Foundation.
Tasks:

* Initialize the React + Vite project.
* Install only necessary dependencies.
* Create the approved folder structure.
* Configure React Router.
* Create basic storefront and admin layouts.
* Set up global CSS variables, reset and typography.
* Implement the localStorage service.
* Create initial fictional product, customer, order and inquiry seed data.

Do not build the actual storefront features yet.
After implementation:

* List files created.
* Give exact commands to run the project.
* Explain how I can verify the setup.
* Report any errors or incomplete tasks.

Keep explanations concise. Do not regenerate files that already exist unnecessarily.
```

## Context supplied

- The approved Phase 1 plan (earlier in the conversation).
- Six adjustments (they became the project's standing rules; see `docs/context-engineering.md`, example 1).
- A task list for Phase 2, an explicit "do not build features yet", and a required report format.

## What the AI produced (summary)

- A Vite project (`package.json`, `vite.config.js`, `index.html`) with only five dependencies: `react`, `react-dom`, `react-router-dom`, `vite`, `@vitejs/plugin-react`.
- The folder structure, routes (`AppRoutes`, `ProtectedRoute`), store and admin layouts, placeholder pages, and a working demo login page.
- CSS foundation: design tokens in `variables.css`, `reset.css`, `global.css`, `utilities.css`.
- `services/storage.js` (get, set, remove, subscribe to the `storage` event, seeding) and read-only entity services.
- Three contexts (`StoreContext`, `CrmContext`, `AuthContext`) that reload data on the `storage` event.
- Fictional seed data with totals computed in code.
- A report with commands, six verification steps, and the statement that the project was not build-tested.

## Iterations

- **A real error.** The first file-creation command failed with `cannot create src/constants/index.js: Directory nonexistent`. The cause was `mkdir -p src/{a,b,c}` being run in a shell that does not support brace expansion, which created wrongly named folders. The AI deleted `src`, created each folder one by one, and wrote the files again.

## Implementation mapping

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/routes/*`, `src/layouts/*`, `src/context/*`, `src/services/storage.js`, `src/services/seedData.js`, `src/constants/index.js`, `src/styles/*`, placeholder files in `src/pages/`.

## Verification

- The seed data was executed in Node: 8 products, 5 customers, 6 orders, 4 inquiries, with customer and order totals that agree.
- The React files were **not** compiled at this stage. The AI said so in its report.
- The student ran the project in a browser later. The details of that test were not shared with the AI.
