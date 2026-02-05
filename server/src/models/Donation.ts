import mongoose, { Schema, Document } from "mongoose";

export interface IDonation extends Document {
  amount: number;
  donorName: string;
  donorEmail: string;
  message?: string;
  status: "pending" | "completed" | "failed";
  stripePaymentIntentId?: string;
  receiptUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    donorName: {
      type: String,
      required: true,
      trim: true,
    },
    donorEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    message: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
    stripePaymentIntentId: {
      type: String,
      trim: true,
    },
    receiptUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
DonationSchema.index({ createdAt: -1 });
DonationSchema.index({ status: 1 });

export default mongoose.model<IDonation>("Donation", DonationSchema);
