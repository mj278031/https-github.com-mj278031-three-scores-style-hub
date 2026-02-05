import express, { Response } from "express";
import { body, validationResult } from "express-validator";
import Newsletter from "../models/Newsletter.js";
import { sendNewsletterWelcome } from "../services/email.js";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";
import rateLimit from "express-rate-limit";

const router = express.Router();

// Rate limiting
const newsletterRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many subscription attempts, please try again later.",
});

// Subscribe to newsletter (public)
router.post(
  "/subscribe",
  newsletterRateLimit,
  [
    body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("name").optional().trim(),
  ],
  async (req: express.Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { email, name } = req.body;

      // Check if already subscribed
      let subscriber = await Newsletter.findOne({ email });

      if (subscriber) {
        if (subscriber.subscribed) {
          res.status(400).json({ error: "Email is already subscribed" });
          return;
        } else {
          // Resubscribe
          subscriber.subscribed = true;
          subscriber.subscribedAt = new Date();
          subscriber.unsubscribedAt = undefined;
          if (name) subscriber.name = name;
          await subscriber.save();
        }
      } else {
        // New subscription
        subscriber = new Newsletter({
          email,
          name,
          subscribed: true,
        });
        await subscriber.save();
      }

      // Send welcome email
      try {
        await sendNewsletterWelcome(email, name);
      } catch (error) {
        console.error("Error sending welcome email:", error);
        // Don't fail the subscription if email fails
      }

      res.status(201).json({
        message: "Successfully subscribed to newsletter",
        subscriber: {
          email: subscriber.email,
          name: subscriber.name,
        },
      });
    } catch (error: any) {
      console.error("Newsletter subscription error:", error);
      if (error.code === 11000) {
        res.status(400).json({ error: "Email is already subscribed" });
        return;
      }
      res.status(500).json({ error: "Failed to subscribe to newsletter" });
    }
  }
);

// Unsubscribe from newsletter (public)
router.post(
  "/unsubscribe",
  [
    body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  ],
  async (req: express.Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const subscriber = await Newsletter.findOne({ email: req.body.email });

      if (!subscriber || !subscriber.subscribed) {
        res.status(404).json({ error: "Email not found or already unsubscribed" });
        return;
      }

      subscriber.subscribed = false;
      subscriber.unsubscribedAt = new Date();
      await subscriber.save();

      res.json({
        message: "Successfully unsubscribed from newsletter",
      });
    } catch (error) {
      console.error("Newsletter unsubscribe error:", error);
      res.status(500).json({ error: "Failed to unsubscribe" });
    }
  }
);

// Get all subscribers (admin only)
router.get("/", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const subscribers = await Newsletter.find()
      .sort({ createdAt: -1 })
      .select("-__v");

    res.json(subscribers);
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    res.status(500).json({ error: "Failed to fetch subscribers" });
  }
});

// Get subscription stats (admin only)
router.get("/stats", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const total = await Newsletter.countDocuments();
    const subscribed = await Newsletter.countDocuments({ subscribed: true });
    const unsubscribed = await Newsletter.countDocuments({ subscribed: false });

    res.json({
      total,
      subscribed,
      unsubscribed,
    });
  } catch (error) {
    console.error("Error fetching newsletter stats:", error);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

export default router;
