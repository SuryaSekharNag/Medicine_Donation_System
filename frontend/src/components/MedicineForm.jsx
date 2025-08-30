import React, { useState } from 'react';

export default function MedicineForm({ onAdd }) {
  const [form, setForm] = useState({
    name: '',
    batch: '',
    expiry: '',
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: name === 'photo' ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.batch || !form.expiry || !form.photo) {
      alert('All fields are required!');
      return;
    }
    if (onAdd) onAdd(form);

    // reset form
    setForm({ name: '', batch: '', expiry: '', photo: null });
    e.target.reset(); // resets file input also
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow p-4 rounded flex flex-col gap-3 w-96"
    >
      <input
        type="text"
        name="name"
        placeholder="Medicine name"
        value={form.name}
        onChange={handleChange}
        required
        className="border px-2 py-1 rounded"
      />

      <input
        type="text"
        name="batch"
        placeholder="Batch number"
        value={form.batch}
        onChange={handleChange}
        required
        className="border px-2 py-1 rounded"
      />

      <input
        type="date"
        name="expiry"
        value={form.expiry}
        onChange={handleChange}
        required
        className="border px-2 py-1 rounded"
      />

      <input
        type="file"
        name="photo"
        accept="image/*"
        onChange={handleChange}
        required
        className="border px-2 py-1 rounded"
      />

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition"
      >
        ➕ Add Medicine
      </button>
    </form>
  );
}
