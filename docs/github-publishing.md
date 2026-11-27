# Publishing to your GitHub account

## What was checked in the project

- `.gitignore` excludes `node_modules`, `dist`, `.env` files, logs and local
  deployment folders. `package-lock.json` is **not** ignored, and should be
  committed: it is created by `npm install`.
- `.env.example` exists. The project uses **no** environment variables, so the
  file only explains that. No `.env` file exists in the project.
- A search for API keys, tokens, bearer strings and private keys found nothing.
  The only password in the project is the **demo admin login** (`admin` /
  `nexus123`), which is meant to be public and protects nothing real. It is
  written in `src/constants/index.js` and the README.

## Before you publish

1. Fill in the placeholders at the top of `README.md` (your name, links) and
   rewrite the problem statement in your own words.
2. Capture the screenshots (`screenshots/README.md`) or delete the README image
   lines you will not use.
3. Run `npm install` and `npm run build` and make sure the build passes.
4. Update `docs/testing.md` with your own test results.

## Step 1: install and set up Git (once)

```bash
git --version                                   # if this fails, install Git from https://git-scm.com
git config --global user.name "Your Name"
git config --global user.email "the-email-used-on-your-GitHub-account@example.com"
```

## Step 2: create an empty repository on GitHub

1. Log in at <https://github.com> and click **New repository** (the green button
   or the **+** menu).
2. Name: `nexus-commerce`.
3. Choose **Public** (or Private if your instructor will be added as a
   collaborator).
4. **Do not** tick "Add a README", "Add .gitignore" or "Choose a licence". The
   project already has its own files.
5. Click **Create repository**. Keep the page open; it shows your repository
   address.

## Step 3: upload your project

Open a terminal **inside the project folder** (the one containing
`package.json`) and run:

```bash
git init
git add .
git status
```

Read the `git status` list before going on. You should see source files, `docs/`,
`prompts/`, `public/`, `screenshots/`, `README.md` and so on. You should **not**
see `node_modules/`, `dist/` or any `.env` file. If you do, stop and check
`.gitignore`.

```bash
git commit -m "Initial commit: NEXUS-COMMERCE"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nexus-commerce.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

**Signing in.** GitHub no longer accepts your account password when you push
from the terminal. Use one of these:

- **Easiest:** use **GitHub Desktop** (<https://desktop.github.com>). Sign in,
  choose *File > Add local repository*, select the project folder, then click
  *Publish repository*.
- **Terminal:** when asked for a password, paste a *personal access token*
  (GitHub > Settings > Developer settings > Personal access tokens). Never save
  that token inside the project or paste it into a file you commit.

## Step 4: check on GitHub

- Refresh the repository page. The README should display, with your screenshots.
- There must be no `node_modules` folder and no `.env` file.
- Open `src/constants/index.js`: it should contain only the demo login, nothing else sensitive.

## Updating later

```bash
git add .
git commit -m "Describe what you changed"
git push
```

If you ever commit a real secret by mistake, deleting it in a later commit is
not enough, because it stays in the history. Change (revoke) that secret
immediately.
