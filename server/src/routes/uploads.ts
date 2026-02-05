import express, { Response } from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "../../uploads");

async function ensureUploadsDir(): Promise<void> {
  try {
    await fs.access(uploadsDir);
  } catch {
    await fs.mkdir(uploadsDir, { recursive: true });
  }
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    await ensureUploadsDir();
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed (jpeg, jpg, png, gif, webp)"));
    }
  },
});

const router = express.Router();

// Upload image (admin only)
router.post(
  "/image",
  authenticateToken,
  upload.single("image"),
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({ error: "No file uploaded" });
        return;
      }

      const fileUrl = `/api/uploads/${req.file.filename}`;
      res.json({
        message: "File uploaded successfully",
        url: fileUrl,
        filename: req.file.filename,
      });
    } catch (error: any) {
      console.error("File upload error:", error);
      res.status(500).json({ error: error.message || "Failed to upload file" });
    }
  }
);

// Serve uploaded files (public)
router.get("/:filename", async (req: express.Request, res: Response): Promise<void> => {
  try {
    const filename = req.params.filename;
    const filepath = path.join(uploadsDir, filename);

    // Security: prevent directory traversal
    if (!filename.match(/^[a-zA-Z0-9-]+\.(jpeg|jpg|png|gif|webp)$/)) {
      res.status(400).json({ error: "Invalid filename" });
      return;
    }

    try {
      await fs.access(filepath);
      res.sendFile(filepath);
    } catch {
      res.status(404).json({ error: "File not found" });
    }
  } catch (error) {
    console.error("Error serving file:", error);
    res.status(500).json({ error: "Failed to serve file" });
  }
});

export default router;
