# 🔐 Secure Setup Guide

## Using Your Credentials

### If this is your MongoDB Password:

Your MongoDB connection string should be:
```
mongodb+srv://admin:al-Fu58iNEZNDIPpK4a1c340k9va1jeoTwCVbgaoqNanm2@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority
```

**Steps:**
1. Go to MongoDB Atlas → Database → Connect
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with: `al-Fu58iNEZNDIPpK4a1c340k9va1jeoTwCVbgaoqNanm2`
5. Add database name: `...mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority`

### If this is your JWT_SECRET:

Use this in Render environment variables:
```
JWT_SECRET = al-Fu58iNEZNDIPpK4a1c340k9va1jeoTwCVbgaoqNanm2
```

---

## ⚠️ Security Reminder

**NEVER commit passwords or secrets to GitHub!**

- ✅ Use environment variables in Render/Vercel
- ✅ Keep `.env` files in `.gitignore` (already done)
- ✅ Don't share these credentials publicly

---

## 🚀 Next Steps

1. **Deploy Backend to Render** (see NEXT_STEPS_MONGODB_READY.md)
   - Add `MONGODB_URI` with your connection string
   - Add `JWT_SECRET` (use the value above if it's a JWT secret)

2. **Deploy Frontend to Vercel**
   - Add `VITE_API_URL` pointing to your Render backend

3. **Test your deployment**

---

**Ready to deploy?** Follow the steps in `NEXT_STEPS_MONGODB_READY.md`!
