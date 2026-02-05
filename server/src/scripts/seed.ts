import dotenv from "dotenv";
import { connectDB } from "../config/database.js";
import AdminUser from "../models/AdminUser.js";
import Project from "../models/Project.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Create default admin user
    const adminExists = await AdminUser.findOne({ email: "MJ278031@students.cavendish.ac.ug" });
    if (!adminExists) {
      const admin = new AdminUser({
        username: "admin",
        email: "MJ278031@students.cavendish.ac.ug",
        password: "admin123", // Change this in production!
      });
      await admin.save();
      console.log("✅ Default admin user created");
      console.log("   Email: MJ278031@students.cavendish.ac.ug");
      console.log("   Password: admin123");
      console.log("   ⚠️  Please change the password after first login!");
    } else {
      console.log("ℹ️  Admin user already exists");
    }

    // Create sample projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      const projects = [
        {
          title: "Education Support Program",
          description: "Providing essential educational resources, school supplies, and mentorship to children in rural schools across Uganda. This program ensures that children have access to quality education regardless of their economic background.",
          goal: 50000,
          currentAmount: 12500,
          status: "active" as const,
        },
        {
          title: "Spiritual Growth Initiative",
          description: "Nurturing character development and spiritual well-being through values-based programs and community guidance. We work with local leaders to create supportive environments for personal growth.",
          status: "active" as const,
        },
        {
          title: "Community Collaboration Project",
          description: "Building partnerships with local organizations and leaders to create sustainable, community-driven solutions. This project focuses on empowering communities to solve their own challenges.",
          goal: 30000,
          currentAmount: 8500,
          status: "active" as const,
        },
      ];

      await Project.insertMany(projects);
      console.log("✅ Sample projects created");
    } else {
      console.log("ℹ️  Projects already exist");
    }

    console.log("✅ Seeding completed!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();
