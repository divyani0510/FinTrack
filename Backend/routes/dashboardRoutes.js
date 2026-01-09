



import express from "express";
import { getDashboardSummary } from "../controllers/dashboardController.js";

const router = express.Router();

// overview summary
router.get("/summary", getDashboardSummary);

export default router;
