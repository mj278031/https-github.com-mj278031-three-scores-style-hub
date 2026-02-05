import PDFDocument from "pdfkit";
import { IDonation } from "../models/Donation.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure receipts directory exists
const receiptsDir = path.join(__dirname, "../../receipts");

async function ensureReceiptsDir(): Promise<void> {
  try {
    await fs.access(receiptsDir);
  } catch {
    await fs.mkdir(receiptsDir, { recursive: true });
  }
}

export async function generateReceipt(donation: IDonation): Promise<string> {
  await ensureReceiptsDir();

  const doc = new PDFDocument({ margin: 50 });
  const filename = `receipt-${donation._id}.pdf`;
  const filepath = path.join(receiptsDir, filename);

  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(filepath);
    doc.pipe(stream);

    // Header
    doc.fontSize(24).text("Tiny Step Big Dream Foundation", { align: "center" });
    doc.moveDown();
    doc.fontSize(16).text("Donation Receipt", { align: "center" });
    doc.moveDown(2);

    // Receipt details
    doc.fontSize(12);
    doc.text(`Receipt Number: ${donation._id}`, { continued: false });
    doc.text(`Date: ${donation.createdAt.toLocaleDateString()}`, { continued: false });
    doc.moveDown();

    // Donor information
    doc.fontSize(14).text("Donor Information:", { underline: true });
    doc.fontSize(12);
    doc.text(`Name: ${donation.donorName}`);
    doc.text(`Email: ${donation.donorEmail}`);
    doc.moveDown();

    // Donation details
    doc.fontSize(14).text("Donation Details:", { underline: true });
    doc.fontSize(12);
    doc.text(`Amount: $${donation.amount.toFixed(2)}`);
    doc.text(`Status: ${donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}`);
    if (donation.message) {
      doc.moveDown();
      doc.text(`Message: ${donation.message}`);
    }
    doc.moveDown(2);

    // Thank you message
    doc.fontSize(12)
      .text(
        "Thank you for your generous donation. Your contribution helps us continue our mission to educate children in rural areas and empower communities.",
        { align: "center" }
      );
    doc.moveDown();

    // Footer
    doc.fontSize(10)
      .text(
        "Tiny Step Big Dream Foundation | This is an official receipt for tax purposes.",
        { align: "center" }
      );

    doc.end();

    stream.on("finish", () => {
      resolve(`/receipts/${filename}`);
    });

    stream.on("error", reject);
  });
}

export function getReceiptPath(filename: string): string {
  return path.join(receiptsDir, filename);
}
