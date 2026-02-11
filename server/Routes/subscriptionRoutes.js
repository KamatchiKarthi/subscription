const express = require("express");
const mongoose = require("mongoose");

const Plan = require("../models/plans");
const Subscription = require("../models/subscription");

const { protect, admin } = require("../middleware/authMiddlware");
const { validate } = require("../middleware/validate");
const { subscribeSchema } = require("../validation/subscriptionSchema");
const { asyncHandler } = require("../utlis/asyncHandler");

const router = express.Router();

const DAY = 24 * 60 * 60 * 1000;

/**
 * GET /api/plans
 */
router.get(
  "/plans",
  asyncHandler(async (req, res) => {
    const plans = await Plan.find().lean();

    res.status(200).json({
      success: true,
      message: "Plans fetched successfully",
      count: plans.length,
      plans,
    });
  }),
);

/**
 * POST /api/subscribe/:planId
 */
router.post("/subscribe/:planId", protect, async (req, res) => {
  const userId = req.user._id;
  console.log("==>>>>>>", userId);

  try {
    const { planId } = req.params;

    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Plan not found",
      });
    }

    const now = new Date();

    // Expire old subscriptions
    await Subscription.updateMany(
      {
        user: userId,
        status: "active",
        endDate: { $lte: now },
      },
      { status: "expired" },
    );

    // Check active subscription
    const existing = await Subscription.findOne({
      user: userId,
      status: "active",
      endDate: { $gt: now },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "You already have an active subscription",
      });
    }

    const newSubscription = await Subscription.create({
      user: userId,
      plan: plan._id,
      startDate: now,
      endDate: new Date(now.getTime() + plan.duration * 86400000),
      status: "active",
    });

    res.status(201).json({
      success: true,
      message: "Subscription created successfully",
      subscription: newSubscription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Subscription failed",
    });
  }
});

/**
 * GET /api/my-subscription
 */
router.get(
  "/my-subscription",
  protect,
  asyncHandler(async (req, res) => {
    const now = new Date();

    await Subscription.updateMany(
      {
        user: req.user.id,
        status: "active",
        endDate: { $lte: now },
      },
      { status: "expired" },
    );

    const subscription = await Subscription.findOne({
      user: req.user.id,
      status: "active",
      endDate: { $gt: now },
    })
      .populate("plan")
      .lean();

    if (!subscription) {
      return res.status(200).json({
        success: true,
        status: "none",
        subscription: null,
      });
    }

    res.status(200).json({
      success: true,
      status: "active",
      subscription,
    });
  }),
);

/**
 * GET /api/admin/subscriptions
 */
router.get(
  "/admin/subscriptions",
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const subscriptions = await Subscription.find()
      .populate("user", "name email role")
      .populate("plan")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      message: "Subscription list fetched",
      count: subscriptions.length,
      subscriptions,
    });
  }),
);

module.exports = router;
