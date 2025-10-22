# RiCore Website Deployment Guide

## 🚀 Deployment Options

I recommend **Vercel** for deploying Next.js applications (it's free and optimized for Next.js).

---

## Option 1: Deploy to Vercel (Recommended) ⭐

### Step 1: Prepare Your Project

1. **Initialize Git** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit - RiCore website"
```

2. **Push to GitHub** (create a new repository):
```bash
# Go to https://github.com/new and create a new repository
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/ricore-website.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Sign up** at https://vercel.com (use GitHub login)

2. **Import Project**:
   - Click "Add New" → "Project"
   - Select your GitHub repository (ricore-website)
   - Vercel will auto-detect it's a Next.js app

3. **Configure Environment Variables**:
   Click "Environment Variables" and add:
   ```
   EMAIL_USER=niioto4@gmail.com
   EMAIL_PASSWORD=ziqwbojnellflfxa
   EMAIL_TO=info@ricore.tech
   ```

4. **Deploy**: Click "Deploy" button

5. **Wait**: Deployment takes 2-3 minutes

### Step 3: Connect Custom Domain

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Enter your custom domain (e.g., `ricore.tech` or `www.ricore.tech`)
4. Follow instructions to update DNS records

**DNS Records to Add** (at your domain registrar):

For `ricore.tech`:
```
Type: A
Name: @
Value: 76.76.21.21
```

For `www.ricore.tech`:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

5. Wait for DNS propagation (can take up to 48 hours, usually 10-30 minutes)

---

## Option 2: Deploy to Netlify

### Step 1: Build Your Project

```bash
npm run build
```

### Step 2: Deploy

1. Sign up at https://netlify.com
2. Drag and drop the `.next` folder OR connect your GitHub repo
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
   
4. Add environment variables in Site settings → Environment variables

5. Connect custom domain in Domain settings

---

## Option 3: Deploy to Your Own Server (VPS)

### Requirements:
- VPS server (DigitalOcean, Linode, AWS, etc.)
- Domain pointing to your server IP
- SSH access

### Steps:

1. **Install Node.js on server**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Install PM2** (process manager):
```bash
sudo npm install -g pm2
```

3. **Upload your code**:
```bash
# On your local machine
npm run build
scp -r ./* user@your-server-ip:/var/www/ricore
```

4. **On server**:
```bash
cd /var/www/ricore
npm install --production
```

5. **Create .env.local** on server:
```bash
nano .env.local
# Add your environment variables
```

6. **Start with PM2**:
```bash
pm2 start npm --name "ricore" -- start
pm2 save
pm2 startup
```

7. **Configure Nginx** (reverse proxy):
```nginx
server {
    listen 80;
    server_name ricore.tech www.ricore.tech;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

8. **Install SSL** (Let's Encrypt):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d ricore.tech -d www.ricore.tech
```

---

## 🔒 Security Checklist Before Deployment

- [ ] Environment variables configured (not in code)
- [ ] `.env.local` added to `.gitignore`
- [ ] Gmail App Password is secure
- [ ] SSL certificate installed (HTTPS)
- [ ] Custom domain DNS configured
- [ ] Email functionality tested

---

## 📋 Post-Deployment Checklist

- [ ] Website loads at custom domain
- [ ] All pages work correctly
- [ ] Contact form sends emails
- [ ] WhatsApp button works
- [ ] Mobile responsive design works
- [ ] All animations load smoothly
- [ ] SSL certificate is active (HTTPS)
- [ ] Social media links work

---

## 🎯 Recommended: Vercel Deployment (Easiest)

**Why Vercel?**
- ✅ Free hosting for Next.js
- ✅ Automatic SSL certificates
- ✅ Global CDN (fast worldwide)
- ✅ Automatic deployments on git push
- ✅ Easy custom domain setup
- ✅ Built-in analytics
- ✅ Zero configuration needed

---

## Need Help?

If you encounter issues:
1. Check build logs in your deployment platform
2. Verify environment variables are set correctly
3. Test contact form after deployment
4. Check DNS propagation status at https://dnschecker.org

---

## Quick Start Commands

```bash
# Build for production
npm run build

# Test production build locally
npm start

# Deploy to Vercel (after installing Vercel CLI)
npm i -g vercel
vercel

# Deploy with custom domain
vercel --prod
```

---

**Next Steps**: Choose your deployment platform and follow the guide above!
