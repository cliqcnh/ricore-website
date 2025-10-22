# RiCore Website - Vercel Deployment Guide

## Step 1: Install Git ✅
1. Download from: https://git-scm.com/download/win
2. Install with default settings
3. Restart VS Code

## Step 2: Initialize Git Repository

Open PowerShell terminal in VS Code and run:

```powershell
# Configure Git (replace with your info)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Initialize repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - RiCore website ready for deployment"

# Set main branch
git branch -M main
```

## Step 3: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `ricore-website` (or any name you prefer)
3. Description: "RiCore Technologies - Complete IT & Digital Solutions"
4. Keep it **Public** (or Private if you prefer)
5. **DO NOT** check "Initialize with README"
6. Click "Create repository"

## Step 4: Connect to GitHub

GitHub will show you commands. Use these:

```powershell
# Add GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/ricore-website.git

# Push code to GitHub
git push -u origin main
```

**Note:** You may be asked to login to GitHub. Follow the prompts.

## Step 5: Deploy to Vercel

### 5.1 Sign Up/Login to Vercel

1. Go to: https://vercel.com
2. Click "Sign Up" (or "Login" if you have an account)
3. **Choose "Continue with GitHub"** ⭐ (Easiest option)
4. Authorize Vercel to access your GitHub

### 5.2 Import Your Project

1. On Vercel dashboard, click "Add New" → "Project"
2. You'll see a list of your GitHub repositories
3. Find "ricore-website" and click "Import"
4. Vercel will auto-detect it's a Next.js project ✅

### 5.3 Configure Project Settings

**Project Name:** `ricore-website` (or customize)

**Framework Preset:** Next.js (should be auto-detected) ✅

**Root Directory:** `./` (leave as default)

**Build Command:** `npm run build` (leave as default) ✅

**Output Directory:** `.next` (leave as default) ✅

### 5.4 Add Environment Variables ⚠️ IMPORTANT

Click "Environment Variables" section and add these **one by one**:

| Name | Value |
|------|-------|
| `EMAIL_USER` | `niioto4@gmail.com` |
| `EMAIL_PASSWORD` | `ziqwbojnellflfxa` |
| `EMAIL_TO` | `info@ricore.tech` |

**How to add:**
1. Type variable name in "Key" field
2. Type value in "Value" field
3. Click "Add"
4. Repeat for all three variables

### 5.5 Deploy!

1. Click the big blue **"Deploy"** button
2. Wait 2-3 minutes while Vercel:
   - Clones your code
   - Installs dependencies
   - Builds your site
   - Deploys it globally

3. You'll see a **"Congratulations!"** screen with confetti 🎉

## Step 6: Get Your Live URL

Vercel will give you a URL like:
```
https://ricore-website.vercel.app
```

**Your website is now LIVE!** 🚀

## Step 7: (Optional) Add Custom Domain

### If you own a domain (e.g., ricore.tech):

1. In Vercel, go to your project
2. Click "Settings" → "Domains"
3. Add your domain: `ricore.tech`
4. Vercel will show you DNS records to add
5. Go to your domain registrar (where you bought the domain)
6. Add these DNS records:

**For root domain (ricore.tech):**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain (www.ricore.tech):**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

7. Wait 10-30 minutes for DNS to propagate
8. Your site will be live at your custom domain! 🎉

## Troubleshooting

### If build fails:
- Check that environment variables are added correctly
- Look at build logs for specific errors
- Contact me for help

### If contact form doesn't work:
- Verify environment variables are set correctly
- Check Gmail app password is correct
- Verify EMAIL_USER has 2FA enabled and app password generated

## Making Updates Later

Whenever you make changes to your website:

```powershell
# Save changes
git add .
git commit -m "Description of changes"
git push

# Vercel automatically redeploys! ✅
```

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Contact: info@ricore.tech
- GitHub: Your repository URL

---

**Last Updated:** October 21, 2025
