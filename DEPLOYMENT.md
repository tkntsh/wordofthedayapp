# Deployment Guide

This guide covers how to push your code to GitHub and deploy your "Word of the Day" application to Vercel.

## 1. Git Setup & Pushing to GitHub

### Initialize Git
If you haven't already initialized git in your project:
```bash
git init
```

### Create a .gitignore
Ensure you have a `.gitignore` file (Next.js creates one by default). It should include:
```
node_modules
.next
.env.local
```

### Stage and Commit Changes
```bash
git add .
git commit -m "Initial commit: Word of the Day app"
```

### Push to GitHub
1. Go to [GitHub.com](https://github.com) and create a new repository (e.g., `word-of-the-day`).
2. **Do not** initialize with README, .gitignore, or license (you already have them).
3. Copy the commands under "…or push an existing repository from the command line":

```bash
git remote add origin https://github.com/YOUR_USERNAME/word-of-the-day.git
git branch -M main
git push -u origin main
```

## 2. Deploying to Vercel

Vercel is the creators of Next.js and provides the easiest deployment experience.

### Option A: Via Vercel Dashboard (Recommended)
1. Go to [Vercel.com](https://vercel.com) and log in.
2. Click **"Add New..."** -> **"Project"**.
3. Import your `word-of-the-day` repository from GitHub.
4. Vercel will automatically detect the Next.js framework.
5. **Build Command**: Leave as default (`next build`).
6. **Output Directory**: Leave as default.
7. **Environment Variables**: No environment variables are needed for this app as the APIs used are public.
8. Click **"Deploy"**.

### Option B: Via Vercel CLI
If you prefer the command line:

1. Install Vercel CLI globally:
   ```bash
   npm i -g vercel
   ```

2. Run deploy command in your project folder:
   ```bash
   vercel
   ```

3. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? (Select your account)
   - Link to existing project? **N**
   - Project name? (Press Enter for default)
   - In which directory? (Press Enter for `./`)
   - Want to modify settings? **N**

4. Your project will be deployed to a production URL (e.g., `https://word-of-the-day-xyz.vercel.app`).

## 3. Verifying Deployment
- Visit the URL provided by Vercel.
- Test the "Generate New Word" button.
- Ensure the layout looks correct on mobile and desktop.
