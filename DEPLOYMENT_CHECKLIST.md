# ✅ Deployment Checklist

Use this checklist to ensure everything is set up correctly before deploying.

## Pre-Deployment

- [ ] Code is committed to GitHub repository
- [ ] All environment variables documented
- [ ] Admin password changed from default (`admin123`)
- [ ] Strong JWT_SECRET generated (32+ characters)

## MongoDB Atlas Setup

- [ ] Account created at https://www.mongodb.com/cloud/atlas
- [ ] Free cluster created (M0 tier)
- [ ] Database user created with admin privileges
- [ ] IP whitelist configured (0.0.0.0/0 for free tier)
- [ ] Connection string copied and password replaced

## Render (Backend) Setup

- [ ] Account created at https://render.com
- [ ] GitHub repository connected
- [ ] Web service created with:
  - [ ] Root directory: `server`
  - [ ] Build command: `npm install && npm run build`
  - [ ] Start command: `npm start`
  - [ ] Plan: Free
- [ ] Environment variables added:
  - [ ] `PORT=10000`
  - [ ] `NODE_ENV=production`
  - [ ] `MONGODB_URI` (from Atlas)
  - [ ] `JWT_SECRET` (strong random string)
  - [ ] `FRONTEND_URL` (will update after Vercel deploy)
  - [ ] `SMTP_USER=MJ278031@students.cavendish.ac.ug`
  - [ ] `SMTP_PASS` (Gmail app password)
  - [ ] `ADMIN_EMAIL=MJ278031@students.cavendish.ac.ug`
  - [ ] `STRIPE_SECRET_KEY` (optional)
  - [ ] `STRIPE_WEBHOOK_SECRET` (optional)
- [ ] Service deployed successfully
- [ ] Backend URL saved (e.g., `https://tiny-step-backend.onrender.com`)
- [ ] Database seeded via Render Shell: `cd server && npm run seed`

## Vercel (Frontend) Setup

- [ ] Account created at https://vercel.com
- [ ] GitHub repository connected
- [ ] Project imported with:
  - [ ] Framework: Vite
  - [ ] Root directory: `./`
  - [ ] Build command: `npm run build`
  - [ ] Output directory: `dist`
- [ ] Environment variables added:
  - [ ] `VITE_API_URL` (your Render backend URL + `/api`)
  - [ ] `VITE_STRIPE_PUBLISHABLE_KEY` (optional)
- [ ] Frontend deployed successfully
- [ ] Frontend URL saved (e.g., `https://your-project.vercel.app`)

## Post-Deployment

- [ ] Updated `FRONTEND_URL` in Render with Vercel URL
- [ ] Backend redeployed (to update CORS)
- [ ] Tested website at Vercel URL
- [ ] Tested admin login
- [ ] Tested donation form
- [ ] Tested contact form
- [ ] Tested newsletter subscription
- [ ] Verified email notifications work
- [ ] Changed admin password from default

## Security

- [ ] Admin password changed
- [ ] Strong JWT_SECRET set
- [ ] Environment variables not committed to Git
- [ ] MongoDB connection string secured
- [ ] Gmail app password used (not regular password)

## Optional Enhancements

- [ ] Custom domain configured
- [ ] Stripe production keys configured
- [ ] SSL certificates verified
- [ ] Analytics added (Google Analytics, etc.)
- [ ] Error monitoring set up (Sentry, etc.)

---

## Quick Reference

### Backend URL
```
https://your-backend.onrender.com
```

### Frontend URL
```
https://your-project.vercel.app
```

### Admin Login
```
Email: MJ278031@students.cavendish.ac.ug
Password: admin123 (CHANGE THIS!)
```

### MongoDB Connection String Format
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority
```
