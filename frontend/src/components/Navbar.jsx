import { NavLink, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `px-2 py-1 rounded transition ${
      isActive
        ? "font-semibold underline underline-offset-4"
        : "hover:underline"
    }`;

  //  navigation to home section
  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      // go to home with hash
      navigate(`/#${sectionId}`);
    } else {
      // already on home → just scroll
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="bg-linear-to-r from-teal-600 to-emerald-600 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      
      {/* LOGO */}
      <h1 className="text-2xl font-extrabold tracking-wide">
        💰 FinTrack
      </h1>

      {/* LINKS */}
      <div className="flex gap-6 items-center text-sm md:text-base">
        
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>

        {/*  About & Contact */}
        <button
          onClick={() => goToSection("about")}
          className="hover:underline transition"
        >
          About
        </button>

        <button
          onClick={() => goToSection("contact")}
          className="hover:underline transition"
        >
          Contact
        </button>

        {token ? (
          <>
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>

            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-lg transition"
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/signup"
            className="bg-white text-teal-600 px-4 py-1 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            SignUp / Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}
