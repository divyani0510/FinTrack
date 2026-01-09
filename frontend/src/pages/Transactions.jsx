import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filterType, setFilterType] = useState(""); // "" | income | expense
  const [search, setSearch] = useState("");

  const user = (() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  })();

  useEffect(() => {
    if (!user?.id) return;

    const fetchTransactions = async () => {
      try {
        const [incomeRes, expenseRes] = await Promise.all([
          api.get(`/income/user/${user.id}`),
          api.get(`/expense/user/${user.id}`)
        ]);

        const incomeTxns = incomeRes.data.map(i => ({
          ...i,
          type: "income",
          title: i.source
        }));

        const expenseTxns = expenseRes.data.map(e => ({
          ...e,
          type: "expense",
          title: e.category,
          description: e.description
        }));

        const all = [...incomeTxns, ...expenseTxns].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );

        setTransactions(all);
      } catch (err) {
        console.error("Transaction fetch error:", err);
      }
    };

    fetchTransactions();
  }, [user?.id]);

  /* FILTER + SEARCH */
  const filteredTransactions = transactions.filter(tx => {
    const typeMatch =
      filterType === "" ? true : tx.type === filterType;

    const textMatch = (tx.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    return typeMatch && textMatch;
  });

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">
        Transaction History
      </h2>

      {/* FILTERS */}
      <div className="flex gap-4 mb-6">
        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All</option>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
      </div>

      {/* LIST */}
      {filteredTransactions.length === 0 && (
        <p className="text-gray-500">
          No transactions found
        </p>
      )}

      <div className="space-y-4">
        {filteredTransactions.map(tx => (
          <div
            key={tx._id}
            className="flex justify-between items-center
                       p-4 bg-white rounded shadow"
          >
            {/* LEFT */}
            <div>
              <p className="font-semibold capitalize">
                {tx.title}
              </p>

              {tx.description && (
                <p className="text-sm text-gray-500">
                  {tx.description}
                </p>
              )}

              <p className="text-xs text-gray-400">
                {new Date(tx.date).toLocaleDateString()}
              </p>
            </div>

            {/* RIGHT */}
            <p
              className={`font-bold ${
                tx.type === "expense"
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {tx.type === "expense" ? "-" : "+"} ₹{tx.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

