# 🚀 Free Hosting Deployment Guide

This guide will help you deploy your Tiny Step Big Dream Foundation website to free hosting services.

## 📋 Overview

- **Backend**: Render (free tier) - https://render.com
- **Frontend**: Vercel (free tier) - https://vercel.com
- **Database**: MongoDB Atlas (free tier) - https://www.mongodb.com/cloud/atlas

## 🗄️ Step 1: Set Up MongoDB Atlas (Free Database)

1. **Create Account**: Go to https://www.mongodb.com/cloud/atlas and sign up (free)

2. **Create Cluster**:
   - Click "Build a Database"
   - Choose FREE (M0) tier
   - Select a cloud provider and region (choose closest to you)
   - Click "Create"

3. **Create Database User**:
   - Go to "Database Access" → "Add New Database User"
   - Username: `admin` (or your choice)
   - Password: Generate secure password (save it!)
   - Database User Privileges: "Atlas admin"
   - Click "Add User"

4. **Whitelist IP Address**:
   - Go to "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (for free tier, or add specific IPs)
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
   - Replace `<password>` with your database user password
   - Add database name: `mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority`

**Save this connection string - you'll need it for Render!**

---

## 🔧 Step 2: Deploy Backend to Render

1. **Create Render Account**: Go to https://render.com and sign up (free with GitHub)

2. **Create New Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository (or create one and push your code)
   - Select your repository

3. **Configure Service**:
   - **Name**: `tiny-step-backend` (or your choice)
   - **Region**: Choose closest to you
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. **Add Environment Variables** (in Render dashboard):
   ```
   PORT=10000
   NODE_ENV=production
   MONGODB_URI=your-mongodb-atlas-connection-string-here
   JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
   FRONTEND_URL=https://your-frontend-url.vercel.app
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=MJ278031@students.cavendish.ac.ug
   SMTP_PASS=your-gmail-app-password
   ADMIN_EMAIL=MJ278031@students.cavendish.ac.ug
   STRIPE_SECRET_KEY=sk_test_... (optional)
   STRIPE_WEBHOOK_SECRET=whsec_... (optional)
   ```

5. **Deploy**: Click "Create Web Service"
   - Wait for build to complete (5-10 minutes)
   - Your backend URL will be: `https://tiny-step-backend.onrender.com` (or similar)

6. **Seed Database** (one-time):
   - In Render dashboard, go to "Shell" tab
   - Run: `cd server && npm run seed`
   - This creates the admin user

**Save your backend URL - you'll need it for the frontend!**

---

## 🎨 Step 3: Deploy Frontend to Vercel

1. **Create Vercel Account**: Go to https://vercel.com and sign up (free with GitHub)

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select the repository

3. **Configure Project**:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Add Environment Variables**:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_... (optional)
   ```

5. **Deploy**: Click "Deploy"
   - Wait for build (2-3 minutes)
   - Your site will be live at: `https://your-project.vercel.app`

6. **Update Backend CORS**:
   - Go back to Render dashboard
   - Update `FRONTEND_URL` environment variable to your Vercel URL
   - Redeploy the backend

---

## ✅ Step 4: Final Configuration

1. **Update Frontend API URL**:
   - In Vercel, go to your project → Settings → Environment Variables
   - Update `VITE_API_URL` to your Render backend URL
   - Redeploy frontend

2. **Test Your Deployment**:
   - Visit your Vercel URL
   - Test admin login: `MJ278031@students.cavendish.ac.ug` / `admin123`
   - Test donation form
   - Test contact form

3. **Set Up Custom Domain** (Optional):
   - In Vercel: Settings → Domains → Add your domain
   - In Render: Settings → Custom Domain → Add your domain

---

## 🔐 Important Security Notes

1. **Change Admin Password**:
   - Login to admin dashboard
   - Change password immediately (currently `admin123`)

2. **Use Strong JWT_SECRET**:
   - Generate a random 32+ character string
   - Update in Render environment variables

3. **Email Setup** (Gmail):
   - Enable 2-factor authentication
   - Generate app password: Google Account → Security → App passwords
   - Use app password in `SMTP_PASS`

---

## 🆘 Troubleshooting

### Backend won't start on Render
- Check build logs in Render dashboard
- Ensure all environment variables are set
- Verify MongoDB connection string is correct
- Check that `PORT` is set (Render uses dynamic ports, but defaults to 10000)

### Frontend can't connect to backend
- Verify `VITE_API_URL` is correct in Vercel
- Check CORS settings in backend (ensure `FRONTEND_URL` matches Vercel URL)
- Check browser console for errors

### Database connection fails
- Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0` (all IPs)
- Check connection string has correct password
- Ensure database user has proper permissions

### Email not working
- Verify SMTP credentials are correct
- Check Gmail app password is used (not regular password)
- Check Render logs for email errors

---

## 📊 Free Tier Limits

### Render (Backend)
- ✅ 750 hours/month free
- ✅ Automatic SSL
- ✅ Sleeps after 15 min inactivity (wakes on request)
- ⚠️ First request after sleep takes ~30 seconds

### Vercel (Frontend)
- ✅ Unlimited deployments
- ✅ Automatic SSL
- ✅ Global CDN
- ✅ 100GB bandwidth/month

### MongoDB Atlas
- ✅ 512MB storage
- ✅ Shared RAM
- ✅ Perfect for development/small projects

---

## 🎉 You're Done!

Your website is now live on free hosting! Share your Vercel URL with others.

**Next Steps**:
- Customize content via admin dashboard
- Add real project images
- Set up Stripe for real payments (optional)
- Configure email notifications
