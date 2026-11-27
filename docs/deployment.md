# Deployment guide

## Status: NOT DEPLOYED

The project is prepared for deployment but has not been deployed. The AI could
not do it because its environment has no internet access and no access to your
accounts. Actual attempt, recorded as it happened:

```
$ npm install
npm error code ENOTFOUND
npm error network request to https://registry.npmjs.org/@vitejs%2fplugin-react failed,
reason: getaddrinfo ENOTFOUND registry.npmjs.org

$ npm run build
> vite build
sh: 1: vite: not found          (exit code 127)
```

No deployment was attempted, because the build could not run. **You need to do
the steps below yourself.**

## What is already prepared

| File | Purpose |
|------|---------|
| `vercel.json` | Sends every URL to `index.html`, so `/shop` or `/admin` still works when refreshed or opened directly (Vercel) |
| `public/_redirects` | The same fallback for Netlify. Vite copies it into `dist/` during the build |
| `netlify.toml` | Tells Netlify to run `npm run build` and publish the `dist` folder |
| `.gitignore` | Keeps `node_modules`, `dist` and `.env` files out of Git |

Without a fallback, a React Router site shows "404 Not Found" if you refresh on
any page other than the home page. These files prevent that. Use only one host.

## Step 0: check the build on your computer first

```bash
npm install
npm run build
npm run preview
```

`npm run build` must finish without errors. Open the address printed by
`npm run preview` and click through the site once. Do not deploy before this
works. Record the result in `docs/testing.md` section 4.

## Option A: Vercel (recommended)

1. Publish the project to GitHub first (`docs/github-publishing.md`).
2. Go to <https://vercel.com> and sign up with your GitHub account.
3. Click **Add New... > Project** and import the `nexus-commerce` repository.
4. Vercel should detect **Vite** automatically. Check these settings:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Do not add environment variables (none are needed).
6. Click **Deploy** and wait for the build.
7. Open the link Vercel gives you (like `https://nexus-commerce-xxxx.vercel.app`).

## Option B: Netlify

1. Publish the project to GitHub first.
2. Go to <https://www.netlify.com> and sign up with GitHub.
3. Click **Add new site > Import an existing project**, choose GitHub and select
   the repository.
4. Build settings should be filled in from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy** and open the site link when it finishes.

**Netlify without GitHub (drag and drop).** Run `npm run build` on your
computer, then drag the `dist` folder onto the "Deploy manually" area at
<https://app.netlify.com/drop>. The `_redirects` file is inside `dist`
automatically.

## After deploying: check the live site

Open the live link and check each item:

- [ ] Home page loads with the hero image and all product images
- [ ] Go to `/shop`, then press the browser refresh button. The page must still load (no 404)
- [ ] Open `/admin` directly. You should reach the login page. Log in with `admin` / `nexus123`
- [ ] Add a product to the cart, check out, and see the order on the admin dashboard
- [ ] Look at the site on your phone

Write the result in the table:

| Date | Host (Vercel or Netlify) | Live URL | Result | Problems found |
|------|--------------------------|----------|--------|----------------|
| | | | | |

Then paste the live URL into the top of `README.md`.

## Important to know about the deployed site

- There is **no shared database**. Each visitor's browser keeps its own copy of
  the data in `localStorage`. An order placed by one person will not appear on
  your dashboard on your computer. Anyone who opens the live link sees fresh demo
  data and can use the whole shop and admin area on their own.
- The demo admin password is public by design. It protects nothing real.
- The site must be hosted at the root of a domain (for example
  `name.vercel.app`). GitHub Pages in a sub-folder would need extra changes.

## Troubleshooting

| Problem | What to try |
|---------|-------------|
| 404 after refreshing a page | Check that `vercel.json` or `public/_redirects` is in the repository and was deployed |
| Build fails on the host but works locally | Read the build log. File names are case sensitive on the host (`Navbar.jsx` is not `navbar.jsx`). The code was checked for this, but your local copy may differ |
| "Node version" error | Use Node 18 or newer. On Netlify set the variable `NODE_VERSION` to `20`; on Vercel choose Node 20 in the project settings |
| Images missing | Check that `public/images/` was committed and the paths start with `/images/` |
| Old data shown after an update | Click "Reset demo data" in the admin dashboard, or clear the site's data in the browser |
