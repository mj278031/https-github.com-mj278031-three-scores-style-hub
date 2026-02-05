import express, { Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import { getReceiptPath } from "../services/receipt.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Serve receipt files (public, but receipts are not easily guessable)
router.get("/:filename", async (req: express.Request, res: Response): Promise<void> => {
  try {
    const filename = req.params.filename;

    // Security: validate filename format
    if (!filename.match(/^receipt-[a-f0-9]{24}\.pdf$/)) {
      res.status(400).json({ error: "Invalid receipt filename" });
      return;
    }

    const receiptsDir = path.join(__dirname, "../../receipts");
    const filepath = path.join(receiptsDir, filename);

    try {
      await fs.access(filepath);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `inline; filename="${filename}"`);
      res.sendFile(filepath);
    } catch {
      res.status(404).json({ error: "Receipt not found" });
    }
  } catch (error) {
    console.error("Error serving receipt:", error);
    res.status(500).json({ error: "Failed to serve receipt" });
  }
});

export default router;
