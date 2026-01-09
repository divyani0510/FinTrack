import { useState } from "react";
import api from "../api/axios";

export default function Expense() {
  const [form, setForm] = useState({
    category: "",
    amount: "",
    date: "",
    description: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const clearMessage = () => {
    setTimeout(() => setMessage(""), 3000);
  };

  // ================= ADD EXPENSE =================
  const addExpense = async () => {
    if (!form.category || !form.amount || !form.date) {
      setMessage("All required fields must be filled ❌");
      setMessageType("error");
      clearMessage();
      return;
    }

    try {
      setLoading(true);

      await api.post("/expense", {
        userId: user.id,
        category: form.category,
        amount: Number(form.amount),
        date: form.date,
        description: form.description
      });

      setMessage("Expense added successfully ✅");
      setMessageType("success");

      setForm({
        category: "",
        amount: "",
        date: "",
        description: ""
      });
    } catch (err) {
      console.error("Add expense error:", err);
      setMessage("Failed to add expense ❌");
      setMessageType("error");
    } finally {
      setLoading(false);
      clearMessage();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-red-100 via-orange-100 to-pink-100 p-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/40">

        {/* Header */}
        <h2 className="text-3xl font-extrabold text-center text-red-600 mb-2">
          💸 Add Expense
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Keep track of where your money goes
        </p>

        {/* Message */}
        {message && (
          <div
            className={`mb-5 p-3 rounded-xl text-center font-medium ${
              messageType === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        {/* Category */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">
            Category
          </label>
          <input
            type="text"
            placeholder="Food / Rent / Travel"
            value={form.category}
            onChange={e =>
              setForm({ ...form, category: e.target.value })
            }
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-400 focus:outline-none transition"
          />
        </div>

        {/* Amount */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">
            Amount
          </label>
          <input
            type="number"
            placeholder="₹ Amount"
            value={form.amount}
            onChange={e =>
              setForm({ ...form, amount: e.target.value })
            }
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-400 focus:outline-none transition"
          />
        </div>

        {/* Date */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={e =>
              setForm({ ...form, date: e.target.value })
            }
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-400 focus:outline-none transition"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-600">
            Description (optional)
          </label>
          <input
            type="text"
            placeholder="Notes about this expense"
            value={form.description}
            onChange={e =>
              setForm({ ...form, description: e.target.value })
            }
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-400 focus:outline-none transition"
          />
        </div>

        {/* Button */}
        <button
          onClick={addExpense}
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white font-bold tracking-wide
            bg-linear-to-r from-red-500 to-pink-600
            hover:from-red-600 hover:to-pink-700
            shadow-lg hover:shadow-xl
            transition-all duration-300 active:scale-95
            ${loading ? "opacity-60 cursor-not-allowed" : ""}
          `}
        >
          {loading ? "Saving..." : "➖ Add Expense"}
        </button>
      </div>
    </div>
  );
}
