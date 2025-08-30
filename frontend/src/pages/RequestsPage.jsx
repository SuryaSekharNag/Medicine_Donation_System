import React, { useEffect, useState } from "react";
import RequestForm from "../components/RequestForm.jsx";
import RequestList from "../components/RequestList.jsx";
import { getRequests, addRequest } from "../api/api.js";

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch user requests
  const fetchRequests = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await getRequests(token);
      setRequests(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Error loading requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Handle new request submission
  const handleAddRequest = async (form) => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("medicine", form.medicine);
      if (form.prescription) {
        formData.append("prescription", form.prescription);
      }

      await addRequest(token, formData);
      alert("Request submitted!");
      fetchRequests(); // refresh requests list
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Medicine Requests</h1>

      {/* Request Form */}
      <RequestForm onAdd={handleAddRequest} />

      {/* Request List */}
      <div className="mt-6">
        {loading ? (
          <p className="text-gray-500">Loading requests...</p>
        ) : requests.length > 0 ? (
          <RequestList requests={requests} />
        ) : (
          <p className="text-gray-500 italic">No requests found. Submit one above.</p>
        )}
      </div>
    </div>
  );
}
