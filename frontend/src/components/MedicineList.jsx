import React, { useState } from "react";

export default function MedicineList({ medicines }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="overflow-x-auto shadow-lg rounded-lg mt-6">
      {/* Table */}
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2 border-b text-left">Name</th>
            <th className="px-4 py-2 border-b text-left">Batch</th>
            <th className="px-4 py-2 border-b text-left">Expiry</th>
            <th className="px-4 py-2 border-b text-left">Status</th>
            <th className="px-4 py-2 border-b text-left">Photo</th>
          </tr>
        </thead>
        <tbody>
          {medicines.length > 0 ? (
            medicines.map((m, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-2 border-b">{m.name}</td>
                <td className="px-4 py-2 border-b">{m.batch}</td>
                <td className="px-4 py-2 border-b">
                  {m.expiry ? new Date(m.expiry).toLocaleDateString() : "N/A"}
                </td>

                <td
                  className={`px-4 py-2 border-b font-semibold ${m.status === "Available"
                    ? "text-green-600"
                    : "text-red-500"
                    }`}
                >
                  {m.status}
                </td>
                <td className="px-4 py-2 border-b">
                  {m.photoUrl ? (
                    <img
                      src={`http://localhost:5000${m.photoUrl}`}
                      alt="medicine"
                      className="h-12 w-12 object-cover rounded-md border cursor-pointer hover:scale-110 transition"
                      onClick={() =>
                        setSelectedImage(`http://localhost:5000${m.photoUrl}`)
                      }
                    />
                  ) : (
                    <span className="text-gray-400 italic">No Image</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                className="px-4 py-6 text-center text-gray-500 italic"
              >
                No medicines found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative">
            <img
              src={selectedImage}
              alt="Medicine Full"
              className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg"
            />
            <button
              className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-full shadow-lg hover:bg-red-700"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
