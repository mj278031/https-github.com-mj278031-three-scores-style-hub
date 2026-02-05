import express, { Response } from "express";
import { body, validationResult } from "express-validator";
import Project from "../models/Project.js";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";

const router = express.Router();

// Get all projects (public - active only)
router.get("/", async (req: express.Request, res: Response): Promise<void> => {
  try {
    const projects = await Project.find({ status: "active" })
      .sort({ createdAt: -1 })
      .select("-__v");

    res.json(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Get all projects including inactive (admin only)
router.get("/all", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const projects = await Project.find()
      .sort({ createdAt: -1 })
      .select("-__v");

    res.json(projects);
  } catch (error) {
    console.error("Error fetching all projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Get single project (public)
router.get("/:id", async (req: express.Request, res: Response): Promise<void> => {
  try {
    const project = await Project.findById(req.params.id).select("-__v");
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json(project);
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

// Create project (admin only)
router.post(
  "/",
  authenticateToken,
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("goal").optional().isFloat({ min: 0 }),
    body("imageUrl").optional().trim().isURL().withMessage("Image URL must be valid"),
    body("status").optional().isIn(["active", "completed", "paused"]),
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const project = new Project({
        title: req.body.title,
        description: req.body.description,
        goal: req.body.goal ? parseFloat(req.body.goal) : undefined,
        currentAmount: req.body.currentAmount ? parseFloat(req.body.currentAmount) : 0,
        imageUrl: req.body.imageUrl,
        status: req.body.status || "active",
      });

      await project.save();

      res.status(201).json({
        message: "Project created successfully",
        project,
      });
    } catch (error) {
      console.error("Project creation error:", error);
      res.status(500).json({ error: "Failed to create project" });
    }
  }
);

// Update project (admin only)
router.put(
  "/:id",
  authenticateToken,
  [
    body("title").optional().trim().notEmpty(),
    body("description").optional().trim().notEmpty(),
    body("goal").optional().isFloat({ min: 0 }),
    body("currentAmount").optional().isFloat({ min: 0 }),
    body("imageUrl").optional().trim().isURL(),
    body("status").optional().isIn(["active", "completed", "paused"]),
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const project = await Project.findById(req.params.id);
      if (!project) {
        res.status(404).json({ error: "Project not found" });
        return;
      }

      // Update fields
      if (req.body.title !== undefined) project.title = req.body.title;
      if (req.body.description !== undefined) project.description = req.body.description;
      if (req.body.goal !== undefined) project.goal = parseFloat(req.body.goal);
      if (req.body.currentAmount !== undefined) project.currentAmount = parseFloat(req.body.currentAmount);
      if (req.body.imageUrl !== undefined) project.imageUrl = req.body.imageUrl;
      if (req.body.status !== undefined) project.status = req.body.status;

      await project.save();

      res.json({
        message: "Project updated successfully",
        project,
      });
    } catch (error) {
      console.error("Project update error:", error);
      res.status(500).json({ error: "Failed to update project" });
    }
  }
);

// Delete project (admin only)
router.delete("/:id", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("Project deletion error:", error);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

export default router;
