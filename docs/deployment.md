# Deployment Guide

## Status: DEPLOYED SUCCESSFULLY

The Nexus Commerce project has been successfully deployed on **Vercel** and is connected to its GitHub repository.

- **Live Website:** https://nexus-commerce-kwsu.vercel.app
- **GitHub Repository:** https://github.com/ahmadyaseen08/nexus-commerce
- **Hosting Platform:** Vercel
- **Deployment Status:** Ready
- **Production Branch:** `main`

## 1. Deployment Configuration

The following files were prepared to support deployment:

| File | Purpose |
|------|---------|
| `vercel.json` | Sends application routes to `index.html`, supporting React Router on Vercel |
| `public/_redirects` | Provides the same fallback configuration for Netlify |
| `netlify.toml` | Defines the Netlify build command and publish directory |
| `.gitignore` | Keeps `node_modules`, `dist` and `.env` files out of Git |

The project uses Vite. Its production build command is `npm run build`, and the generated output directory is `dist`.

## 2. Vercel Deployment

The project was deployed using the following process:

1. The project source code was uploaded to GitHub.
2. The GitHub repository was imported into Vercel.
3. Vercel detected the Vite project.
4. The build command was configured as `npm run build`.
5. The output directory was set to `dist`.
6. The project was deployed successfully.
7. Vercel generated the production URL.

**Production URL:** https://nexus-commerce-kwsu.vercel.app

## 3. Build and Preview Verification

The following commands were successfully executed on the student's computer:

```bash
npm install
npm run build
npm run preview
```

The dependencies were installed, the Vite production build completed successfully, and the local production preview ran successfully.

## 4. Deployment Verification

The following live website checks were confirmed:

| Test | Result |
|------|--------|
| Open the live homepage | Passed |
| Open the Shop page | Passed |
| Open a Product Detail page | Passed |
| Refresh a Product Detail page | Passed |
| Add products to cart | Passed |
| Increase and decrease cart quantities | Passed |
| Remove products from cart | Passed |

The live homepage, Shop page, Product Detail page and basic cart operations were verified.

Other detailed browser tests are documented separately in `docs/testing.md`.

## 5. Important Project Limitations

- The application does not use a shared backend database. Each visitor's browser stores its own data using `localStorage`.
- Orders placed by one visitor will not appear in another visitor's admin dashboard.
- Each visitor receives their own demo data.
- The admin login credentials are for demonstration purposes only and do not provide secure server-side authentication.
- The application is hosted at the root of the Vercel domain.

## 6. Deployment Configuration for Future Updates

The GitHub repository is connected to Vercel.

When changes are committed and pushed to the production branch (`main`), Vercel can automatically create a new deployment.

For future updates:

1. Make the required changes to the project.
2. Commit and push the changes to GitHub.
3. Check the deployment status in the Vercel dashboard.
4. Open the live website to verify the update.

## 7. Troubleshooting

| Problem | What to check |
|---------|---------------|
| 404 after refreshing a page | Check that `vercel.json` is present and deployed |
| Build fails on Vercel | Review the deployment build logs |
| Images are missing | Check that image files exist in `public/images/` and paths are correct |
| Old demo data appears | Use Reset demo data in the admin dashboard |
| Changes are not visible | Check whether the latest GitHub commit has been deployed |

