// src/pages/HomePage.jsx
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function HomePage() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-4 text-center">
      {/* Hero Section */}
      <h1 className="text-4xl md:text-6xl font-extrabold text-blue-800 drop-shadow-lg">
        MedLink
      </h1>
      <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl">
        Reduce medicine wastage and improve access by securely matching
        <span className="font-semibold text-blue-700"> verified donations </span>
        with
        <span className="font-semibold text-blue-700"> verified needs</span>.
      </p>

      {/* Auth Buttons */}
      <div className="mt-8 flex gap-4">
        {!user ? (
          <>
            <Link
              to="/login"
              className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 bg-white border border-blue-700 text-blue-700 font-semibold rounded-lg shadow-md hover:bg-blue-50 transition"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="text-lg font-semibold text-blue-800">
              Welcome, {user.name} ({user.role})
            </span>
           
          </>
        )}
      </div>

      {/* Features */}
      <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-5xl">
        <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-blue-600">
          <h2 className="text-xl font-bold text-blue-800">Donor</h2>
          <p className="mt-2 text-gray-600">
            List medicines, upload expiry details, and schedule pickup/drop-off.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-green-600">
          <h2 className="text-xl font-bold text-green-800">Receiver</h2>
          <p className="mt-2 text-gray-600">
            Search verified donations, upload prescription, and request medicines.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-purple-600">
          <h2 className="text-xl font-bold text-purple-800">Admin</h2>
          <p className="mt-2 text-gray-600">
            Verify medicines, ensure compliance, resolve disputes, and maintain audit logs.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-gray-500 text-sm">
        © {new Date().getFullYear()} MedLink • Built with ❤️ for MCA Final Year
      </footer>
    </div>
  );
}
