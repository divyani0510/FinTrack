
import express from "express";
import {
  addExpense,
  getExpensesByUser,
} from "../controllers/expenseController.js";

const router = express.Router();

// add expense
router.post("/", addExpense);

// get all expenses of user
router.get("/user/:userId", getExpensesByUser);

export default router;




