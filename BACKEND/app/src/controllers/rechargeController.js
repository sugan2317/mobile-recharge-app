const mongoose = require("mongoose");
const Recharge = require("../models/rechargeModel");
const Plan = require("../models/planModel");
const User = require("../models/userModel");

// GET all recharges (supports filtering by userId, userEmail, or mobileNumber)
exports.getAllRecharges = async (req, res) => {
  try {
    const { userId, userEmail, mobileNumber } = req.query;

    const query = {};
    if (userId) query.userId = userId;
    if (userEmail) query.userEmail = userEmail;
    if (mobileNumber) query.mobileNumber = mobileNumber;

    const recharges = await Recharge.find(query)
      .sort({ createdAt: -1 })
      .populate("userId", "name email")
      .populate("planId");

    res.json(recharges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE recharge
exports.createRecharge = async (req, res) => {
  try {
    const {
      mobile,
      operator,
      circle,
      planId,
      amount,
      planDetails,
      paymentMethod,
      status
    } = req.body;

    if (!mobile || !operator || !amount) {
      return res.status(400).json({ error: "mobile, operator, and amount are required" });
    }

    // For demo purposes, create a simple recharge record without user authentication
    const rechargePayload = {
      userId: new mongoose.Types.ObjectId(), // Dummy user ID for demo
      planId: planId || new mongoose.Types.ObjectId(), // Dummy plan ID if not provided
      mobileNumber: mobile,
      operator: operator.toUpperCase(),
      planAmount: Number(amount),
      planDetails: typeof planDetails === 'string' ? { description: planDetails } : planDetails,
      status: (status || "SUCCESS").toUpperCase(),
      referenceId: `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`
    };

    const newRecharge = new Recharge(rechargePayload);
    const savedRecharge = await newRecharge.save();
    res.status(201).json(savedRecharge);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Simplified version for demo without authentication
exports.createSimpleRecharge = async (req, res) => {
  try {
    const rechargeData = {
      ...req.body,
      userId: new mongoose.Types.ObjectId(),
      planId: new mongoose.Types.ObjectId(),
      mobileNumber: req.body.mobile,
      planAmount: req.body.amount,
      operator: req.body.operator?.toUpperCase() || 'UNKNOWN',
      status: 'SUCCESS',
      referenceId: `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`
    };
    
    const recharge = await Recharge.create(rechargeData);
    res.status(201).json(recharge);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
