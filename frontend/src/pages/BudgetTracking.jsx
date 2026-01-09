import { useEffect, useState } from "react";
import api from "../api/axios";

export default function BudgetTracking() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

 
  const user = (() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  })();

  const userId = user?.id; 
  const month = new Date().toISOString().slice(0, 7);

  useEffect(() => {
    if (!userId) {
      console.error("User not found in localStorage");
      setLoading(false);
      return;
    }

    const fetchTracking = async () => {
      try {
        console.log("Fetching budget tracking for:", userId, month);

        const res = await api.get(
          `/budget/tracking/${userId}/${month}`
        );

        console.log("Tracking response:", res.data);

        setData(res.data || []);
      } catch (err) {
        console.error("Tracking API error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTracking();
  }, [userId, month]); 

  if (loading) {
    return (
      <p className="text-center mt-20 text-gray-500">
        Loading budget tracking...
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 to-purple-100 p-6">
      <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur rounded-3xl shadow-xl p-8">

        <h2 className="text-3xl font-extrabold text-center text-purple-600 mb-6">
          📊 Budget Tracking ({month})
        </h2>

        {data.length === 0 && (
          <p className="text-center text-gray-500">
            No budgets or expenses found for this month
          </p>
        )}

        {data.map((item, index) => {
          const percent =
            item.limit > 0
              ? Math.min(
                  Math.round((item.spent / item.limit) * 100),
                  100
                )
              : 0;

          return (
            <div key={index} className="mb-6">
              <div className="flex justify-between mb-1">
                <span className="font-semibold capitalize">
                  {item.category}
                </span>
                <span className="text-sm text-gray-600">
                  ₹{item.spent} / ₹{item.limit}
                </span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className={`h-4 rounded-full ${
                    percent < 70
                      ? "bg-green-500"
                      : percent < 90
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>

              <p className="text-xs mt-1 text-gray-500">
                {percent}% used
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
