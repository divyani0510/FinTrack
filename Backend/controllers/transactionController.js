import Income from "../models/income.js";
import Expense from "../models/expense.js";
import mongoose from "mongoose";

export const getTransactions = async (req, res) => {
  try {
    const { userId } = req.params;

    const userObjectId = new mongoose.Types.ObjectId(String(userId));

    const incomes = await Income.find({ userId: userObjectId }).lean();
    const expenses = await Expense.find({ userId: userObjectId }).lean();

    const incomeTx = incomes.map(i => ({
      _id: i._id,
      type: "Income",
      title: i.source,
      amount: i.amount,
      date: i.date
    }));

    const expenseTx = expenses.map(e => ({
      _id: e._id,
      type: "Expense",
      title: e.category,
      amount: e.amount,
      date: e.date
    }));

    const transactions = [...incomeTx, ...expenseTx].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    res.json(transactions);
  } catch (err) {
    console.error("Transaction error:", err);
    res.status(500).json({ message: "Transaction fetch failed" });
  }
};
