import React from 'react';
import AuditLog from '../components/AuditLog';

export default function AdminPage() {
  // Example dummy logs (later fetch from backend API)
  const logs = [
    {
      type: "LOGIN",
      actor: "AdminUser",
      timestamp: Date.now(),
      description: "Admin logged into the system",
    },
    {
      type: "ADD_MEDICINE",
      actor: "Donor123",
      timestamp: Date.now() - 1000 * 60 * 60,
      description: "Donated 20 strips of Paracetamol",
    },
    {
      type: "REQUEST_MEDICINE",
      actor: "Recipient45",
      timestamp: Date.now() - 1000 * 60 * 120,
      description: "Requested 5 strips of Amoxicillin",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <AuditLog logs={logs} />
    </div>
  );
}
