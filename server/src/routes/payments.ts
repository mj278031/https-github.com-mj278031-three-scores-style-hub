import express, { Response } from "express";
import Stripe from "stripe";
import { body, validationResult } from "express-validator";
import Donation from "../models/Donation.js";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";
import { generateReceipt } from "../services/receipt.js";
import { sendDonationConfirmation } from "../services/email.js";
import rateLimit from "express-rate-limit";

const router = express.Router();

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-11-20.acacia",
});

// Rate limiting
const paymentRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many payment attempts, please try again later.",
});

// Create payment intent
router.post(
  "/create-intent",
  paymentRateLimit,
  [
    body("amount").isFloat({ min: 0.01 }).withMessage("Amount must be at least 0.01"),
    body("donorName").trim().notEmpty().withMessage("Name is required"),
    body("donorEmail").isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("message").optional().trim(),
  ],
  async (req: express.Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      if (!process.env.STRIPE_SECRET_KEY) {
        res.status(500).json({ error: "Payment processing not configured" });
        return;
      }

      const amount = parseFloat(req.body.amount);
      const amountInCents = Math.round(amount * 100);

      // Create donation record with pending status
      const donation = new Donation({
        amount,
        donorName: req.body.donorName,
        donorEmail: req.body.donorEmail,
        message: req.body.message || "",
        status: "pending",
      });
      await donation.save();

      // Create Stripe payment intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: "usd",
        metadata: {
          donationId: donation._id.toString(),
          donorName: req.body.donorName,
          donorEmail: req.body.donorEmail,
        },
        description: `Donation to Tiny Step Big Dream Foundation - $${amount.toFixed(2)}`,
      });

      // Update donation with payment intent ID
      donation.stripePaymentIntentId = paymentIntent.id;
      await donation.save();

      res.json({
        clientSecret: paymentIntent.client_secret,
        donationId: donation._id,
      });
    } catch (error: any) {
      console.error("Payment intent creation error:", error);
      res.status(500).json({ error: error.message || "Failed to create payment intent" });
    }
  }
);

// Webhook handler for Stripe events
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req: express.Request, res: Response): Promise<void> => {
    const sig = req.headers["stripe-signature"] as string;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.warn("⚠️ Stripe webhook secret not configured");
      res.status(400).send("Webhook secret not configured");
      return;
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err: any) {
      console.error("Webhook signature verification failed:", err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }

    try {
      if (event.type === "payment_intent.succeeded") {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const donationId = paymentIntent.metadata.donationId;

        if (donationId) {
          const donation = await Donation.findById(donationId);
          if (donation && donation.status === "pending") {
            donation.status = "completed";

            // Generate receipt
            try {
              const receiptUrl = await generateReceipt(donation);
              donation.receiptUrl = receiptUrl;
            } catch (error) {
              console.error("Error generating receipt:", error);
            }

            await donation.save();

            // Send confirmation email
            try {
              await sendDonationConfirmation(
                donation.donorEmail,
                donation.donorName,
                donation.amount,
                donation.receiptUrl
              );
            } catch (error) {
              console.error("Error sending confirmation email:", error);
            }
          }
        }
      } else if (event.type === "payment_intent.payment_failed") {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const donationId = paymentIntent.metadata.donationId;

        if (donationId) {
          await Donation.findByIdAndUpdate(donationId, { status: "failed" });
        }
      }

      res.json({ received: true });
    } catch (error) {
      console.error("Webhook processing error:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  }
);

// Verify payment status
router.get("/verify/:donationId", async (req: express.Request, res: Response): Promise<void> => {
  try {
    const donation = await Donation.findById(req.params.donationId);
    if (!donation) {
      res.status(404).json({ error: "Donation not found" });
      return;
    }

    res.json({
      status: donation.status,
      receiptUrl: donation.receiptUrl,
    });
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({ error: "Failed to verify payment" });
  }
});

export default router;
