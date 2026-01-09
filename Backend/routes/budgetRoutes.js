




import express from "express";
import {
  addBudget,
  getBudgetTracking
} from "../controllers/budgetController.js";

const router = express.Router();

/* ADD BUDGET */
router.post("/", addBudget);

/* TRACKING */
router.get("/tracking/:userId/:month", getBudgetTracking);

export default router;






