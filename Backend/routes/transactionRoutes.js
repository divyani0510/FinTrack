import express from "express";
import { getTransactions } from "../controllers/transactionController.js";

const router = express.Router();

// GET all transactions (income + expense)
router.get("/:userId", getTransactions);

export default router;

