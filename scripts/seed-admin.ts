import "dotenv/config";

import connectDB from "../src/lib/mongodb";
import User from "../src/models/User";
import { hashPassword } from "../src/lib/password";

async function seedAdmin() {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD is missing");
    }

    if (password.length < 8) {
      throw new Error("Admin password must be at least 8 characters");
    }

    const existingAdmin = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingAdmin) {
      console.log("Admin account already exists.");
      return;
    }

    const hashedPassword = await hashPassword(password);

    await User.create({
      name: "BuildTrack Admin",
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });

    console.log("Default Admin created successfully!");
  } catch (error) {
    console.error("Admin Seed Error:", error);
    process.exitCode = 1;
  } finally {
    await import("mongoose").then(({ default: mongoose }) =>
      mongoose.disconnect()
    );
  }
}

seedAdmin();