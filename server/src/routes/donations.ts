import express, { Response } from "express";
import { body, validationResult } from "express-validator";
import Donation from "../models/Donation.js";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";
import rateLimit from "express-rate-limit";

const router = express.Router();

// Rate limiting for donation creation
const donationRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: "Too many donation attempts, please try again later.",
});

// Create donation (public)
router.post(
  "/",
  donationRateLimit,
  [
    body("amount").isFloat({ min: 0.01 }).withMessage("Amount must be at least 0.01"),
    body("donorName").trim().notEmpty().withMessage("Name is required"),
    body("donorEmail").isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("message").optional().trim(),
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const donation = new Donation({
        amount: parseFloat(req.body.amount),
        donorName: req.body.donorName,
        donorEmail: req.body.donorEmail,
        message: req.body.message || "",
        status: "completed", // In production, this would depend on payment gateway
      });

      await donation.save();

      res.status(201).json({
        message: "Donation received successfully",
        donation: {
          id: donation._id,
          amount: donation.amount,
          donorName: donation.donorName,
          createdAt: donation.createdAt,
        },
      });
    } catch (error) {
      console.error("Donation creation error:", error);
      res.status(500).json({ error: "Failed to process donation" });
    }
  }
);

// Get all donations (admin only)
router.get("/", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const donations = await Donation.find()
      .sort({ createdAt: -1 })
      .select("-__v");

    res.json(donations);
  } catch (error) {
    console.error("Error fetching donations:", error);
    res.status(500).json({ error: "Failed to fetch donations" });
  }
});

export default router;
