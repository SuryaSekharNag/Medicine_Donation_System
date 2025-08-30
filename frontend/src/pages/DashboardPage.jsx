import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  // Fetch user info or role from token/localStorage or API
  useEffect(() => {
    // For demo, role stored in localStorage after login
    const storedRole = localStorage.getItem('userRole');
    setRole(storedRole || 'donor'); // fallback to donor if none found
  }, []);

  if (!role) {
    return (
      <div className="p-6 text-center">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">MedLink Dashboard</h1>

      {role === "donor" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Donor Panel</h2>
          <p className="mb-4">
            Manage your medicine donations and view your inventory status.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => navigate('/meds')}
              className="bg-blue-600 text-white px-5 py-3 rounded hover:bg-blue-700"
            >
              Manage Inventory
            </button>
            <button
              onClick={() => navigate('/requests')}
              className="bg-green-600 text-white px-5 py-3 rounded hover:bg-green-700"
            >
              View Requests
            </button>
          </div>
        </section>
      )}

      {role === "receiver" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Receiver Panel</h2>
          <p className="mb-4">
            Request medicines and track your request status.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => navigate('/requests')}
              className="bg-green-600 text-white px-5 py-3 rounded hover:bg-green-700"
            >
              Make a Request
            </button>
            <button
              onClick={() => navigate('/meds')}
              className="bg-blue-600 text-white px-5 py-3 rounded hover:bg-blue-700"
            >
              View Available Medicines
            </button>
          </div>
        </section>
      )}

      {role === "admin" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Admin Panel</h2>
          <p className="mb-4">
            Verify donations and requests, resolve disputes, and monitor audit logs.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => navigate('/admin')}
              className="bg-red-600 text-white px-5 py-3 rounded hover:bg-red-700"
            >
              Manage Verifications
            </button>
            <button
              onClick={() => navigate('/audit-logs')}
              className="bg-yellow-600 text-white px-5 py-3 rounded hover:bg-yellow-700"
            >
              Audit Logs
            </button>
          </div>
        </section>
      )}

      <section>
        <h2 className="text-lg font-semibold mb-3">General Info</h2>
        <p>
          MedLink helps reduce medicine wastage by connecting verified donors to verified receivers efficiently.
        </p>
      </section>
    </div>
  );
}
