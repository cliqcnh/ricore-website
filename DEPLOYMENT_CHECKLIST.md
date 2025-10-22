# 🚀 Quick Deployment Checklist

## Before You Start
- [ ] Install Git from https://git-scm.com/download/win
- [ ] Restart VS Code after Git installation
- [ ] Have a GitHub account (create at https://github.com/signup if needed)

---

## Deployment Steps

### ✅ Step 1: Git Setup (5 minutes)
```powershell
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
git init
git add .
git commit -m "Initial commit - RiCore website"
git branch -M main
```

### ✅ Step 2: Create GitHub Repo (2 minutes)
1. Go to https://github.com/new
2. Name: `ricore-website`
3. Click "Create repository"
4. Copy the repository URL

### ✅ Step 3: Push to GitHub (1 minute)
```powershell
git remote add origin YOUR_GITHUB_URL_HERE
git push -u origin main
```

### ✅ Step 4: Deploy on Vercel (3 minutes)
1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New" → "Project"
4. Select `ricore-website`
5. Add these environment variables:
   - EMAIL_USER = `niioto4@gmail.com`
   - EMAIL_PASSWORD = `ziqwbojnellflfxa`
   - EMAIL_TO = `info@ricore.tech`
6. Click "Deploy"

### ✅ Step 5: Celebrate! 🎉
Your website is LIVE at: `https://ricore-website.vercel.app`

---

## Environment Variables (Copy These)

```
EMAIL_USER=niioto4@gmail.com
EMAIL_PASSWORD=ziqwbojnellflfxa
EMAIL_TO=info@ricore.tech
```

---

## Total Time: ~15 minutes
## Cost: FREE! 🎉

---

## After Deployment - Test These:

- [ ] Visit your live URL
- [ ] Test contact form
- [ ] Check all sections load
- [ ] Test on mobile device
- [ ] Verify footer links work
- [ ] Test legal pages (Privacy, Terms, Cookie)

---

## Making Future Updates:

```powershell
git add .
git commit -m "Your update description"
git push
```

Vercel automatically redeploys! ✅

---

**Need the detailed guide? See VERCEL_DEPLOYMENT.md**
