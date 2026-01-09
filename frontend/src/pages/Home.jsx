import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <section className="min-h-screen flex flex-col justify-center items-center bg-linear-to-br from-teal-600 to-emerald-500 text-white px-6 text-center">
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Take Control of Your Finances
        </h1>

        <p className="max-w-2xl text-lg md:text-xl mb-8">
          FinTrack helps you track income, expenses, budgets, and
          manage your money smartly — all in one place.
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <NavLink
            to="/signup"
            className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </NavLink>

          <NavLink
            to="/login"
            className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition"
          >
            Login
          </NavLink>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section
        id="about"
        className="py-20 px-8 bg-white text-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          About FinTrack
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
          FinTrack is a personal finance tracker designed to help
          individuals monitor their income and expenses, set budgets,
          and make better financial decisions with clarity and ease.
        </p>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-20 px-8 bg-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">Track Expenses</h3>
            <p className="text-gray-600">
              Log your daily expenses and know exactly where your money goes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">Manage Income</h3>
            <p className="text-gray-600">
              Add multiple income sources and track your earnings easily.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">Set Budgets</h3>
            <p className="text-gray-600">
              Create category-wise budgets and stay in control financially.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section
        id="contact"
        className="py-20 px-8 bg-white text-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Contact Us
        </h2>

        <p className="text-gray-600 text-lg mb-4">
          Have questions or suggestions? We’d love to hear from you.
        </p>

        <p className="text-gray-700">
          📧 support@fintrack.com <br />
          📞 +91 98765 43210
        </p>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-white text-center py-4">
        © {new Date().getFullYear()} FinTrack. All rights reserved.
      </footer>

    </div>
  );
}
