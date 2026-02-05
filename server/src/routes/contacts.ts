import express, { Response } from "express";
import { body, validationResult } from "express-validator";
import ContactMessage from "../models/ContactMessage.js";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";
import rateLimit from "express-rate-limit";
import { sendContactNotification } from "../services/email.js";

const router = express.Router();

// Rate limiting for contact form
const contactRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: "Too many contact form submissions, please try again later.",
});

// Create contact message (public)
router.post(
  "/",
  contactRateLimit,
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("subject").optional().trim(),
    body("message").trim().notEmpty().withMessage("Message is required"),
  ],
  async (req: express.Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const contactMessage = new ContactMessage({
        name: req.body.name,
        email: req.body.email,
        subject: req.body.subject || "",
        message: req.body.message,
      });

      await contactMessage.save();

      // Send notification email to admin
      try {
        const adminEmail = process.env.ADMIN_EMAIL || "MJ278031@students.cavendish.ac.ug";
        await sendContactNotification(
          adminEmail,
          contactMessage.name,
          contactMessage.email,
          contactMessage.subject || "No subject",
          contactMessage.message
        );
      } catch (error) {
        console.error("Error sending contact notification email:", error);
        // Don't fail the request if email fails
      }

      res.status(201).json({
        message: "Contact message sent successfully",
        id: contactMessage._id,
      });
    } catch (error) {
      console.error("Contact message creation error:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  }
);

// Get all messages (admin only)
router.get("/", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const messages = await ContactMessage.find()
      .sort({ createdAt: -1 })
      .select("-__v");

    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// Mark message as read (admin only)
router.patch("/:id/read", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );

    if (!message) {
      res.status(404).json({ error: "Message not found" });
      return;
    }

    res.json({ message: "Message marked as read", contactMessage: message });
  } catch (error) {
    console.error("Error updating message:", error);
    res.status(500).json({ error: "Failed to update message" });
  }
});

export default router;
