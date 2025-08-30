import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

// Pages
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import MedsPage from "./pages/MedsPage.jsx";
import RequestsPage from "./pages/RequestsPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
// import AuditLogsPage from "./pages/AuditLogsPage.jsx";

function App() {
  return (
    <Router>
      {/* Navbar is always visible */}
      <Navbar />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/meds" element={<MedsPage />} />
        <Route path="/requests" element={<RequestsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        {/* <Route path="/audit-logs" element={<AuditLogsPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
