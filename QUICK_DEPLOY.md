# 🚀 Quick Free Deployment (5 Minutes)

Deploy your website to free hosting in just a few steps!

## ⚡ Super Quick Start

### Step 1: Push to GitHub (2 min)
```bash
# If you haven't already
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: MongoDB Atlas (2 min)
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create FREE cluster (M0)
3. Create database user (save password!)
4. Network Access → Allow from anywhere (0.0.0.0/0)
5. Get connection string → Replace `<password>` with your password
6. Add database name: `...mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority`

### Step 3: Deploy Backend - Render (3 min)
1. Go to https://render.com → Sign up with GitHub
2. Click "New +" → "Web Service"
3. Connect your GitHub repo
4. Settings:
   - **Name**: `tiny-step-backend`
   - **Root Directory**: `server`
   - **Build**: `npm install && npm run build`
   - **Start**: `npm start`
   - **Plan**: Free
5. Add Environment Variables:
   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=your-atlas-connection-string
   JWT_SECRET=generate-random-32-chars-minimum
   FRONTEND_URL=https://your-app.vercel.app (update after Vercel)
   SMTP_USER=MJ278031@students.cavendish.ac.ug
   ADMIN_EMAIL=MJ278031@students.cavendish.ac.ug
   ```
6. Click "Create Web Service"
7. Wait 5-10 min for deployment
8. Copy your backend URL (e.g., `https://tiny-step-backend.onrender.com`)

### Step 4: Seed Database (1 min)
1. In Render dashboard → Your service → "Shell" tab
2. Run: `cd server && npm run seed`
3. Wait for "✅ Seeding completed!"

### Step 5: Deploy Frontend - Vercel (2 min)
1. Go to https://vercel.com → Sign up with GitHub
2. Click "Add New..." → "Project"
3. Import your GitHub repo
4. Settings (auto-detected):
   - Framework: Vite ✅
   - Build: `npm run build` ✅
   - Output: `dist` ✅
5. Add Environment Variable:
   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```
6. Click "Deploy"
7. Wait 2-3 min
8. Copy your frontend URL (e.g., `https://your-app.vercel.app`)

### Step 6: Update CORS (1 min)
1. Go back to Render dashboard
2. Environment → Edit `FRONTEND_URL` → Paste your Vercel URL
3. Click "Save Changes" → Auto-redeploys

## ✅ Done! Your site is live!

Visit your Vercel URL and test:
- Homepage: `https://your-app.vercel.app`
- Admin: `https://your-app.vercel.app/admin/login`
  - Email: `MJ278031@students.cavendish.ac.ug`
  - Password: `admin123` (⚠️ CHANGE THIS!)

## 🎯 What You Get (100% Free)

✅ **Backend**: Render free tier (750 hours/month)
✅ **Frontend**: Vercel free tier (unlimited)
✅ **Database**: MongoDB Atlas free tier (512MB)
✅ **SSL**: Automatic HTTPS
✅ **CDN**: Global content delivery
✅ **No Credit Card Required**

## 🔧 Generate JWT_SECRET

Run this in terminal to generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Or use this online: https://randomkeygen.com/

## 📝 Important Notes

1. **Render free tier sleeps** after 15 min inactivity (wakes automatically, ~30s delay)
2. **Change admin password** immediately after first login
3. **Email setup** (optional): Gmail requires app password (not regular password)

## 🆘 Need Help?

- See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions
- See [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) for checklist

---

**Total Time**: ~15 minutes
**Cost**: $0.00 forever (free tier)
