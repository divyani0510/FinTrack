import mongoose from "mongoose";
import Budget from "../models/budget.js";
import Expense from "../models/expense.js";

/* ================= ADD BUDGET ================= */
export const addBudget = async (req, res) => {
  try {
    const { userId, category, limit, month } = req.body;

    if (!userId || !category || !limit || !month) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const normalizedCategory = category.trim().toLowerCase();

    const existing = await Budget.findOne({
      userId,
      category: normalizedCategory,
      month
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "Budget already exists for this category & month" });
    }

    const budget = await Budget.create({
      userId,
      category: normalizedCategory,
      limit,
      month
    });

    res.status(201).json(budget);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save budget" });
  }
};

/* ================= BUDGET TRACKING ================= */
export const getBudgetTracking = async (req, res) => {
  try {
    const { userId, month } = req.params;

    const objectUserId = new mongoose.Types.ObjectId(userId);

    // first & last day of month (SAFE)
    const startDate = new Date(`${month}-01`);
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + 1);

    const budgets = await Budget.find({
      userId: objectUserId,
      month
    });

    const expenses = await Expense.aggregate([
      {
        $match: {
          userId: objectUserId, // ✅ FIX
          date: {
            $gte: startDate,
            $lt: endDate // ✅ FIX
          }
        }
      },
      {
        $group: {
          _id: { $toLower: "$category" }, // ✅ FIX
          total: { $sum: "$amount" }
        }
      }
    ]);

    const expenseMap = {};
    expenses.forEach(e => {
      expenseMap[e._id] = e.total;
    });

    const tracking = budgets.map(b => ({
      category: b.category,
      limit: b.limit,
      spent: expenseMap[b.category] || 0
    }));

    res.json(tracking);
  } catch (err) {
    console.error("Tracking error:", err);
    res.status(500).json({ message: "Tracking failed" });
  }
};
