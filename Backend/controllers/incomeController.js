// //important

// import mongoose from "mongoose";
// import Income from "../models/income.js";

// /* ================= ADD INCOME ================= */
// export const addIncome = async (req, res) => {
//   try {
//     const { userId, amount, source, date } = req.body;

//     // ✅ VALIDATION ONLY
//     if (!userId || !amount || !source || !date) {
//       return res.status(400).json({
//         message: "All required fields must be filled"
//       });
//     }

//     if (isNaN(amount) || amount <= 0) {
//       return res.status(400).json({
//         message: "Amount must be a valid number"
//       });
//     }

//     const income = await Income.create(req.body);
//     res.status(201).json(income);

//   } catch (err) {
//     console.error("Add income error:", err);
//     res.status(500).json({ message: "Income add failed" });
//   }
// };


// /* ================= LIST INCOME BY USER ================= */
// export const getIncomeByUser = async (req, res) => {
//   try {
//     const income = await Income.find({
//       userId: req.params.userId
//     }).sort({ date: -1 });

//     res.json(income);

//   } catch (err) {
//     console.error("Get income error:", err);
//     res.status(500).json({ message: "Fetch income failed" });
//   }
// };


/* ================= INCOME SUMMARY ================= */
// export const getIncomeSummary = async (req, res) => {
//   try {
//     const data = await Income.aggregate([
//       {
//         $match: {
//           userId: req.params.userId
//         }
//       },
//       {
//         $group: {
//           _id: "$date",
//           total: { $sum: "$amount" }
//         }
//       },
//       { $sort: { _id: -1 } }
//     ]);

//     const summary = {};
//     data.forEach(item => {
//       summary[item._id] = item.total;
//     });

//     res.json(summary);

//   } catch (err) {
//     console.error("Income summary error:", err);
//     res.status(500).json({ message: "Summary fetch failed" });
//   }
// };





import Income from "../models/income.js";
import mongoose from "mongoose";

/* ================= ADD INCOME ================= */
export const addIncome = async (req, res) => {
  try {
    const { userId, source, amount, date } = req.body;

    if (!userId || !source || !amount || !date) {
      return res.status(400).json({ message: "All fields required" });
    }

    const userObjectId = new mongoose.Types.ObjectId(String(userId));

    const income = await Income.create({
      userId: userObjectId,
      source,
      amount: Number(amount),
      date: new Date(date)
    });

    res.status(201).json(income);
  } catch (err) {
    console.error("Add income error:", err);
    res.status(500).json({ message: "Income add failed" });
  }
};

/* ================= GET USER INCOMES ================= */
export const getIncomesByUser = async (req, res) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.params.userId);

    const incomes = await Income.find({ userId: userObjectId }).sort({
      date: -1
    });

    res.json(incomes);
  } catch (err) {
    res.status(500).json({ message: "Fetch incomes failed" });
  }
};

