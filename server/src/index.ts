import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { connectDB } from "./config/database.js";
import authRoutes from "./routes/auth.js";
import donationRoutes from "./routes/donations.js";
import projectRoutes from "./routes/projects.js";
import contactRoutes from "./routes/contacts.js";
import statsRoutes from "./routes/stats.js";
import paymentRoutes from "./routes/payments.js";
import newsletterRoutes from "./routes/newsletter.js";
import uploadRoutes from "./routes/uploads.js";
import receiptRoutes from "./routes/receipts.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// Security middleware
app.use(helmet());
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/receipts", receiptRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Tiny Step Big Dream API is running" });
});

// Error handling middleware
app.use(errorHandler);

// Connect to database and start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV || "development"}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to database:", error);
    process.exit(1);
  });
