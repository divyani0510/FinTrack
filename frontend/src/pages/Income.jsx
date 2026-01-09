import { useState } from "react";
import api from "../api/axios";

export default function Income() {
  const [form, setForm] = useState({
    source: "",
    amount: "",
    date: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const clearMessage = () => {
    setTimeout(() => setMessage(""), 3000);
  };

  // ================= ADD INCOME =================
  const addIncome = async () => {
    if (!form.source || !form.amount || !form.date) {
      setMessage("All fields are required ❌");
      setMessageType("error");
      clearMessage();
      return;
    }

    try {
      setLoading(true);

      await api.post("/income", {
        userId: user.id,
        source: form.source,
        amount: Number(form.amount),
        date: form.date
      });

      setMessage("Income added successfully ✅");
      setMessageType("success");
      setForm({ source: "", amount: "", date: "" });
    } catch (err) {
      console.error("Add income error:", err);
      setMessage("Failed to add income ❌");
      setMessageType("error");
    } finally {
      setLoading(false);
      clearMessage();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-100 via-blue-100 to-purple-100 p-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/40">

        {/* Header */}
        <h2 className="text-3xl font-extrabold text-center text-green-600 mb-2">
          💰 Add Income
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Track your earnings effortlessly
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

        {/* Income Source */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">
            Income Source
          </label>
          <input
            type="text"
            placeholder="Salary / Freelance / Business"
            value={form.source}
            onChange={e =>
              setForm({ ...form, source: e.target.value })
            }
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none transition"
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
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none transition"
          />
        </div>

        {/* Date */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-600">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={e =>
              setForm({ ...form, date: e.target.value })
            }
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none transition"
          />
        </div>

        {/* Button */}
        <button
          onClick={addIncome}
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white font-bold tracking-wide
            bg-linear-to-r from-green-500 to-emerald-600
            hover:from-green-600 hover:to-emerald-700
            shadow-lg hover:shadow-xl
            transition-all duration-300 active:scale-95
            ${loading ? "opacity-60 cursor-not-allowed" : ""}
          `}
        >
          {loading ? "Saving..." : "➕ Add Income"}
        </button>
      </div>
    </div>
  );
}
