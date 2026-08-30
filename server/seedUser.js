require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

const seedUser = async () => {
  try {
    await connectDB();

    const email = "sir.test@gmail.com";
    const password = "12345678";

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Test user already exists.");
      console.log("Email:", email);
      console.log("Password:", password);

      await mongoose.connection.close();
      process.exit(0);
    }

    const user = await User.create({
      name: "Sir Test User",
      email,
      password,
      role: "admin",
    });

    console.log("=================================");
    console.log("Test user created successfully!");
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Role:", user.role);
    console.log("=================================");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seed user failed:", error);

    await mongoose.connection.close();
    process.exit(1);
  }
};

seedUser();