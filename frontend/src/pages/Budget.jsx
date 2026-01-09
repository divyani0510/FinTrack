import { useState } from "react";
import api from "../api/axios";

export default function Budget() {
  const [form, setForm] = useState({
    category: "",
    limit: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const month = new Date().toISOString().slice(0, 7);

  const clearMessage = () => {
    setTimeout(() => setMessage(""), 3000);
  };

  // ================= ADD BUDGET =================
  const addBudget = async () => {
    if (!form.category || !form.limit) {
      setMessage("All fields are required ❌");
      setMessageType("error");
      clearMessage();
      return;
    }

    try {
      setLoading(true);

      await api.post("/budget", {
        userId: user.id,
        category: form.category,
        limit: Number(form.limit),
        month
      });

      setMessage("Budget saved successfully ✅");
      setMessageType("success");

      setForm({ category: "", limit: "" });
    } catch (err) {
      console.error("Add budget error:", err);
      setMessage("Failed to save budget ❌");
      setMessageType("error");
    } finally {
      setLoading(false);
      clearMessage();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-100 via-indigo-100 to-blue-100 p-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/40">

        {/* Header */}
        <h2 className="text-3xl font-extrabold text-center text-purple-600 mb-2">
          📈 Set Budget
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Monthly Budget · <span className="font-semibold">{month}</span>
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
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
          />
        </div>

        {/* Limit */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-600">
            Monthly Limit
          </label>
          <input
            type="number"
            placeholder="₹ Budget Limit"
            value={form.limit}
            onChange={e =>
              setForm({ ...form, limit: e.target.value })
            }
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
          />
        </div>

        {/* Button */}
        <button
          onClick={addBudget}
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white font-bold tracking-wide
            bg-linear-to-r from-purple-500 to-indigo-600
            hover:from-purple-600 hover:to-indigo-700
            shadow-lg hover:shadow-xl
            transition-all duration-300 active:scale-95
            ${loading ? "opacity-60 cursor-not-allowed" : ""}
          `}
        >
          {loading ? "Saving..." : "💾 Save Budget"}
        </button>
      </div>
    </div>
  );
}
