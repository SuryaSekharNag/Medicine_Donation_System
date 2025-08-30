import React, { useState, useRef } from 'react';

export default function RequestForm({ onAdd }) {
  const [form, setForm] = useState({ medicine: '', prescription: null });
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    if (e.target.name === "prescription") {
      setForm({ ...form, prescription: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.medicine.trim()) {
      alert("Please enter a medicine name.");
      return;
    }

    if (onAdd) onAdd(form);

    // Reset form & file input
    setForm({ medicine: '', prescription: null });
    if (fileInputRef.current) fileInputRef.current.value = null;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow p-6 rounded-lg flex flex-col gap-4 w-96"
    >
      <h2 className="text-lg font-semibold">Request a Medicine</h2>

      {/* Medicine Input */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Medicine Name</label>
        <input
          type="text"
          name="medicine"
          placeholder="Enter medicine name"
          value={form.medicine}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded"
        />
      </div>

      {/* Prescription Upload */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Prescription (if required)</label>
        <input
          ref={fileInputRef}
          type="file"
          name="prescription"
          accept="image/*,.pdf"
          onChange={handleChange}
          className="border px-3 py-2 rounded"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded transition"
      >
        Submit Request
      </button>
    </form>
  );
}
