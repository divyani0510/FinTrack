import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-3 rounded-lg font-medium transition ${
      isActive
        ? "bg-blue-500 text-white"
        : "text-gray-600 hover:bg-blue-50"
    }`;

  return (
    <aside className="w-64 bg-white shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-8">📊 Dashboard</h2>

      <nav className="space-y-2">
        <NavLink to="/dashboard" end className={linkClass}>
          Overview
        </NavLink>
        <NavLink to="/dashboard/income" className={linkClass}>
          Income
        </NavLink>
        <NavLink to="/dashboard/expense" className={linkClass}>
          Expense
        </NavLink>
        <NavLink to="/dashboard/budget" className={linkClass}>
          Budget
        </NavLink>
        <NavLink to="/dashboard/budget-tracking" className={linkClass}>
          Budget Tracking
        </NavLink>
        <NavLink to="/dashboard/transactions" className={linkClass}>
          Transactions
        </NavLink>
      </nav>
    </aside>
  );
}
