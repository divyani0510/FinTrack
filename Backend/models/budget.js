import mongoose from "mongoose";


const budgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  category: {
    type: String,
    lowercase: true,
    required: true
  },
  limit: {
    type: Number,
    required: true
  },
  month: {
    type: String, // YYYY-MM
    required: true
  }
});

export default mongoose.model("Budget", budgetSchema);
