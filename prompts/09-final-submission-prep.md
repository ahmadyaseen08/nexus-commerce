# Prompt 11: Final submission preparation

## Prompt (verbatim)

```text
My Nexus Commerce project is already built, and I have personally tested the application in my browser.
I do NOT want Phase 7 or unnecessary new features.
I want to finish the remaining requirements of my GDGoC Beyond Prompting Capstone Assignment.
Please inspect my existing project and complete only the following remaining tasks:
1. Professional Visuals

* Add professional, realistic images for all 8 existing products.
* Add an attractive homepage hero/banner image.
* Ensure images load reliably and look good on desktop and mobile.

2. Production Build

* Run the production build and fix any build errors.
* Do not claim success unless the build actually passes.

3. README

* Project overview and problem statement.
* Features and technology stack.
* Installation and run commands.
* Architecture and data persistence explanation.
* Demo admin login credentials.
* Screenshots section.

4. Prompt Documentation

* Create the prompts/ directory and INDEX.md.
* Document the actual prompts used during development.
* Include context supplied, iterations, implementation mapping and verification.
* Use actual conversation history where available. Do not fabricate prompts or AI outputs.

5. Context Engineering

* Document at least one real context-engineering example using the project's actual data or constraints.
* Explain how it was implemented and verified.

6. Testing Documentation

* Create docs/testing.md.
* Include the browser tests I personally completed and their actual results.
* Clearly identify anything not tested yet.

7. Screenshots

* Prepare a screenshots folder and tell me which actual website screens I need to capture.
* Never create fake screenshots.

8. GitHub Preparation

* Check .gitignore and .env.example.
* Ensure no passwords, API keys or secrets are committed.
* Prepare the repository for my own GitHub account. Guide me through publishing it.

9. Deployment

* Prepare the project for Vercel or Netlify.
* Add the correct React Router fallback configuration if needed.
* Guide me through deployment.
* If deployment cannot be completed, document the actual attempt and error.

Important restrictions:

* Do not rebuild working features.
* Do not change existing business logic, CRM, cart or checkout.
* Do not add unnecessary dependencies or advanced features.
* Do not invent test results, screenshots, prompts or deployment success.
* Keep everything beginner-friendly and explain what I need to do manually.

At the end, provide the updated project ZIP and a checklist of completed and remaining submission requirements.
```

## Context supplied

- The existing project and the full conversation history (used for these prompt files).
- Nine numbered tasks and a list of restrictions.
- The student's statement that they tested the app in their browser. The tests and results were **not** described, so `docs/testing.md` leaves the results for the student to fill in.

## What the AI did (actual results)

| Task | Result |
|------|--------|
| 1. Images | **Partly done.** The AI has no internet access and no image tool, so it could not get photographs. It drew 8 original vector (SVG) product illustrations and a hero banner, rendered them to PNG and looked at them, and wired them in. The README explains how to swap in real photos |
| 2. Production build | **Not verified.** `npm install` failed with `ENOTFOUND registry.npmjs.org`; `npm run build` failed with `vite: not found`. Only an esbuild bundle check was possible, which is not the same thing |
| 3. README | Written |
| 4. Prompt documentation | These files |
| 5. Context engineering | `docs/context-engineering.md` (3 examples) |
| 6. Testing documentation | `docs/testing.md`. Browser results left blank for the student |
| 7. Screenshots | Folder and shot list prepared. No images created |
| 8. GitHub | `.gitignore` improved, `.env.example` added, secret scan run, publishing guide written |
| 9. Deployment | `vercel.json`, `netlify.toml`, `public/_redirects` added and a guide written. **Not deployed** |

## Iterations

- A shell command failed with `Bad substitution` (a bash-only variable used in a plain shell). The AI re-ran the remaining checks with bash.
- The AI rendered its illustrations and checked them visually. It removed two faint decorative bars from the hero that looked like leftover placeholders.
- While writing the documents the AI recomputed the seed totals and found its earlier Phase 5 revenue figure ($732.40) was wrong; the correct value is $733.43.
- The data version was increased from 2 to 3 so browsers pick up the new image paths. The first load after updating resets the demo data once.

## Implementation mapping

- Images: `public/images/hero.svg`, `public/images/products/*.svg`; `src/services/seedData.js` (`productImage`); `src/constants/index.js` (`DATA_VERSION`); `src/pages/store/HomePage.jsx` and `HomePage.css` (hero layout).
- Old files removed: `public/images/categories/` and `placeholder.svg` (no longer referenced).
- Repository and deploy files: `.gitignore`, `.env.example`, `vercel.json`, `netlify.toml`, `public/_redirects`.
- Documents: `README.md`, `docs/*`, `prompts/*`, `screenshots/README.md`.

No business logic, cart, checkout or CRM code was changed.

## Verification

- esbuild bundle of the whole app after the changes: completed with no errors or warnings.
- All 8 seed image paths point to existing files, the hero exists, and all 9 SVGs are valid XML.
- Architecture claims in the README and `docs/context-engineering.md` were checked against the code with searches.
- Secret scan: only the demo admin credential was found.
- **Not verified:** the Vite production build, deployment, browser appearance of the new images and hero on real screens, and screenshots.
