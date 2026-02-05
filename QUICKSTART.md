# Quick Start Guide

## 🚀 Running the Application

### Step 1: Install MongoDB
Make sure MongoDB is running locally, or use MongoDB Atlas.

**Local MongoDB:**
```bash
# Windows (if installed)
# MongoDB should be running on mongodb://localhost:27017

# Or use Docker:
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**MongoDB Atlas (Cloud):**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string

### Step 2: Setup Backend

```bash
cd server
npm install

# Create .env file (copy from .env.example)
# Windows:
copy .env.example .env

# Or manually create .env with:
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tiny-step-big-dream
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
FRONTEND_URL=http://localhost:5173

# Seed the database (creates admin user and sample projects)
npm run seed

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### Step 3: Setup Frontend

Open a **new terminal**:

```bash
# From project root
npm install

# Create .env file
# Windows:
echo VITE_API_URL=http://localhost:5000/api > .env

# Or manually create .env with:
VITE_API_URL=http://localhost:5000/api

# Start the frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

### Step 4: Access the Application

1. **Public Website**: http://localhost:5173
   - Browse the home page
   - View projects
   - Make a donation
   - Submit contact form

2. **Admin Dashboard**: http://localhost:5173/admin/login
   - Email: `MJ278031@students.cavendish.ac.ug`
   - Password: `admin123`
   - ⚠️ **Change password after first login!**

## 🧪 Testing the Application

### Test Donation Flow
1. Go to http://localhost:5173/donate
2. Fill in donation form
3. Submit donation
4. Check admin dashboard to see donation

### Test Contact Form
1. Go to http://localhost:5173/contact
2. Fill in contact form
3. Submit message
4. Check admin dashboard to see message

### Test Admin Features
1. Login at http://localhost:5173/admin/login
2. View dashboard stats
3. View all donations
4. Create/Edit/Delete projects
5. View contact messages

## 📝 Default Admin Credentials

- **Email**: `MJ278031@students.cavendish.ac.ug`
- **Password**: `admin123`

⚠️ **IMPORTANT**: Change this password immediately after first login!

## 🔧 Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists in `server/` directory
- Check if port 5000 is available

### Frontend can't connect to API
- Verify backend is running on port 5000
- Check `.env` file has `VITE_API_URL=http://localhost:5000/api`
- Restart frontend dev server after creating `.env`

### Database connection error
- Verify MongoDB is running
- Check `MONGODB_URI` in backend `.env` is correct
- For MongoDB Atlas, ensure IP whitelist includes your IP

### Admin login doesn't work
- Make sure you ran `npm run seed` in the server directory
- Check email: `MJ278031@students.cavendish.ac.ug`
- Check password: `admin123`

## 🎯 Next Steps

1. **Customize Content**:
   - Update project information in admin dashboard
   - Customize mission/vision on homepage
   - Add real project images

2. **Production Deployment**:
   - Deploy backend to Render/Railway/Heroku
   - Deploy frontend to Vercel/Netlify
   - Use MongoDB Atlas for production database
   - Set strong JWT_SECRET
   - Update CORS settings

3. **Payment Gateway Integration**:
   - Integrate Stripe/PayPal for real donations
   - Update donation form to use payment gateway
   - Handle webhooks for payment confirmation

4. **Additional Features** (Optional):
   - Email notifications
   - Newsletter subscription
   - Donation receipts
   - Project progress tracking
   - Image uploads for projects
