const Plan = require("../models/planModel");

// GET plans (optionally filter by operator and category)
exports.getPlans = async (req, res) => {
  try {
    const { operator, category } = req.query;
    const query = {};
    if (operator) query.operator = operator.toUpperCase();
    if (category) query.category = category.toUpperCase();

    // Default to only showing Active plans unless admin (omitted for now) calls
    query.status = "Active";

    const plans = await Plan.find(query).sort({ price: 1 });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE plan (admin use)
// CREATE plan (admin use)
exports.createPlan = async (req, res) => {
  try {
    // Basic validation could go here
    const payload = { ...req.body };
    if (payload.operator) payload.operator = payload.operator.toUpperCase();
    if (payload.category) payload.category = payload.category.toUpperCase();

    const plan = await Plan.create(payload);
    res.status(201).json(plan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE plan
exports.updatePlan = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Plan.findByIdAndUpdate(
      id,
      { ...req.body, operator: (req.body.operator || "").toUpperCase() },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: "Plan not found" });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE plan
exports.deletePlan = async (req, res) => {
  try {
    const { id } = req.params;
    await Plan.findByIdAndDelete(id);
    res.json({ message: "Plan deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
