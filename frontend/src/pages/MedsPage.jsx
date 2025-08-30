import React, { useEffect, useState } from 'react';
import MedicineForm from '../components/MedicineForm.jsx';
import MedicineList from '../components/MedicineList.jsx';
import { getInventory, addMedicine } from '../api/api.js';

export default function MedsPage() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchMeds = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const token = localStorage.getItem('token');
      const res = await getInventory(token);
      setMedicines(res.data || []);
    } catch {
      setMessage({ type: 'error', text: 'Error loading inventory. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeds();
  }, []);

  const handleAddMedicine = async (form) => {
    setMessage(null);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('batch', form.batch);
      formData.append('expiry', form.expiry);
      if (form.photo) formData.append('photo', form.photo);

      await addMedicine(token, formData);
      setMessage({ type: 'success', text: 'Medicine added successfully!' });
      fetchMeds();
    } catch {
      setMessage({ type: 'error', text: 'Failed to add medicine. Please try again.' });
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4 font-bold">Your Inventory</h1>

      {message && (
        <div
          className={`mb-4 p-2 rounded ${
            message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {message.text}
        </div>
      )}

      <MedicineForm onAdd={handleAddMedicine} />

      <div className="mt-6">
        {loading ? (
          <p className="text-gray-500">Loading medicines...</p>
        ) : medicines.length > 0 ? (
          <MedicineList medicines={medicines} />
        ) : (
          <p className="text-gray-500">No medicines found in your inventory.</p>
        )}
      </div>
    </div>
  );
}
