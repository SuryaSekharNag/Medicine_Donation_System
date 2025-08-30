import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const activeClass = "text-blue-600 bg-white px-3 py-2 rounded font-medium";
  const inactiveClass =
    "text-white hover:bg-blue-500 px-3 py-2 rounded font-medium";

  const role = user?.role;

  return (
    <nav className="bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
      {/* Logo */}
      <div
        className="flex items-center cursor-pointer"
        onClick={() => navigate("/")}
      >
        <span className="font-bold text-xl tracking-tight">MedLink</span>
      </div>

      {/* Mobile menu toggle */}
      <div className="lg:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white focus:outline-none text-xl"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Links */}
      <div
        className={`${
          menuOpen ? "block" : "hidden"
        } w-full lg:flex lg:items-center lg:w-auto`}
      >
        <div className="text-sm lg:flex-grow flex flex-col lg:flex-row gap-3 mt-3 lg:mt-0">
          {!role && (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Register
              </NavLink>
            </>
          )}

          {role === "donor" && (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/meds"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Inventory
              </NavLink>
              <NavLink
                to="/requests"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Requests
              </NavLink>
            </>
          )}

          {role === "receiver" && (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/requests"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Requests
              </NavLink>
              <NavLink
                to="/meds"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Medicines
              </NavLink>
            </>
          )}

          {role === "admin" && (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Admin Panel
              </NavLink>
              <NavLink
                to="/audit-logs"
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                Audit Logs
              </NavLink>
            </>
          )}
        </div>

        {role && (
          <div className="mt-3 lg:mt-0 lg:ml-4 flex items-center gap-3">
            {user && <span className="font-semibold">👤 {user.name}</span>}
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded text-white font-semibold"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
