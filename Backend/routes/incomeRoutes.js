
import express from "express";
import {
  addIncome,
  getIncomesByUser,
} from "../controllers/incomeController.js";

const router = express.Router();

// add income
router.post("/", addIncome);

// get all incomes of user
router.get("/user/:userId", getIncomesByUser);



export default router;

