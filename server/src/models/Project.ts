import mongoose, { Schema, Document } from "mongoose";

export interface IProject extends Document {
  title: string;
  description: string;
  goal?: number;
  currentAmount?: number;
  imageUrl?: string;
  status: "active" | "completed" | "paused";
  progress?: number; // Percentage (0-100)
  milestones?: Array<{
    title: string;
    description: string;
    completed: boolean;
    completedAt?: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    goal: {
      type: Number,
      min: 0,
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "completed", "paused"],
      default: "active",
    },
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    milestones: [
      {
        title: String,
        description: String,
        completed: { type: Boolean, default: false },
        completedAt: Date,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
ProjectSchema.index({ status: 1 });
ProjectSchema.index({ createdAt: -1 });

export default mongoose.model<IProject>("Project", ProjectSchema);
