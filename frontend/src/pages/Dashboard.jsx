import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="bg-white rounded-2xl shadow p-6 min-h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
