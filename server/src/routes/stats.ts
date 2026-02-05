import express, { Response } from "express";
import Donation from "../models/Donation.js";
import Project from "../models/Project.js";
import ContactMessage from "../models/ContactMessage.js";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";

const router = express.Router();

// Get public stats
router.get("/", async (req: express.Request, res: Response): Promise<void> => {
  try {
    const totalDonations = await Donation.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } },
    ]);

    const activeProjects = await Project.countDocuments({ status: "active" });

    const stats = {
      totalRaised: totalDonations[0]?.total || 0,
      totalDonations: totalDonations[0]?.count || 0,
      activeProjects,
    };

    res.json(stats);
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// Get detailed stats (admin only)
router.get("/detailed", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const totalDonations = await Donation.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } },
    ]);

    const pendingDonations = await Donation.countDocuments({ status: "pending" });
    const totalProjects = await Project.countDocuments();
    const activeProjects = await Project.countDocuments({ status: "active" });
    const unreadMessages = await ContactMessage.countDocuments({ read: false });
    const totalMessages = await ContactMessage.countDocuments();

    // Recent donations (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentDonations = await Donation.aggregate([
      { $match: { status: "completed", createdAt: { $gte: sevenDaysAgo } } },
      { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } },
    ]);

    const stats = {
      totalRaised: totalDonations[0]?.total || 0,
      totalDonations: totalDonations[0]?.count || 0,
      pendingDonations,
      totalProjects,
      activeProjects,
      unreadMessages,
      totalMessages,
      recentDonations: {
        amount: recentDonations[0]?.total || 0,
        count: recentDonations[0]?.count || 0,
      },
    };

    res.json(stats);
  } catch (error) {
    console.error("Error fetching detailed stats:", error);
    res.status(500).json({ error: "Failed to fetch detailed stats" });
  }
});

export default router;
