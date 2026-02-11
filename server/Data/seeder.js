require("dotenv").config();
const mongoose = require("mongoose");
const Plan = require("../models/plans");

const seedPlans = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    // Clear existing plans
    await Plan.deleteMany();

    const plans = [
      {
        name: "Basic",
        price: 9,
        duration: 30,
        features: ["Access to dashboard", "Email support", "Basic analytics"],
      },
      {
        name: "Pro",
        price: 29,
        duration: 30,
        features: [
          "Everything in Basic",
          "Priority email support",
          "Advanced analytics",
          "Export reports (CSV)",
        ],
      },
      {
        name: "Business",
        price: 79,
        duration: 90,
        features: [
          "Everything in Pro",
          "Team collaboration",
          "Role-based access",
          "API access",
        ],
      },
      {
        name: "Enterprise",
        price: 199,
        duration: 365,
        features: [
          "Everything in Business",
          "Dedicated account manager",
          "Custom integrations",
          "24/7 priority support",
        ],
      },
    ];

    await Plan.insertMany(plans);

    console.log("✅ Plans seeded successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedPlans();
