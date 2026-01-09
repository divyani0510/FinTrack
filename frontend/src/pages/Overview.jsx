import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Overview() {
  const [data, setData] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0
  });

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user?.id) return;

    api
      .get(`/dashboard/summary?userId=${user.id}`)
      .then(res => {
        setData(res.data);
      })
      .catch(err => console.error(err));
  }, [user?.id]);

  return (
    <div className="flex justify-center mt-8">
      {/* 🔽 gap increased here */}
      <div className="flex flex-col gap-10 w-full max-w-md">
        <Card
          title="Total Income"
          value={data.totalIncome}
          bg="bg-green-100"
          text="text-green-700"
        />

        <Card
          title="Total Expense"
          value={data.totalExpense}
          bg="bg-red-100"
          text="text-red-700"
        />

        <Card
          title="Total Balance"
          value={data.balance}
          bg="bg-blue-100"
          text="text-blue-700"
        />
      </div>
    </div>
  );
}

const Card = ({ title, value, bg, text }) => (
  <div className={`${bg} p-6 rounded-xl shadow w-full`}>
    <h3 className="text-lg font-semibold text-gray-700 text-center">
      {title}
    </h3>
    <p className={`text-3xl font-bold ${text} text-center mt-2`}>
      ₹{value}
    </p>
  </div>
);
