import Expense from "../models/expense.js";
import mongoose from "mongoose";

/* ================= ADD EXPENSE ================= */
export const addExpense = async (req, res) => {
  try {
    const { userId, category, amount, date, description } = req.body;

    if (!userId || !category || !amount || !date) {
      return res.status(400).json({ message: "All fields required" });
    }

    const userObjectId = new mongoose.Types.ObjectId(String(userId));

    const expense = await Expense.create({
      userId: userObjectId,
      category: category.trim().toLowerCase(), // 🔥 FIX
      amount: Number(amount),
      date: new Date(date),
      description
    });

    res.status(201).json(expense);
  } catch (err) {
    console.error("Add expense error:", err);
    res.status(500).json({ message: "Expense add failed" });
  }
};

/* ================= GET USER EXPENSES ================= */
export const getExpensesByUser = async (req, res) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.params.userId);

    const expenses = await Expense.find({ userId: userObjectId }).sort({
      date: -1
    });

    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: "Fetch expenses failed" });
  }
};


