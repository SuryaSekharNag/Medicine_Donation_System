import React from "react";

export default function RequestList({ requests }) {
    if (!requests || requests.length === 0) {
        return (
            <p className="text-gray-600 mt-4">No requests found. Submit one above.</p>
        );
    }

    return (
        <div className="overflow-x-auto mt-6">
            <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
                <thead className="bg-gray-100 border-b">
                    <tr>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                            Medicine
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                            Prescription
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                            Status
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((r, idx) => (
                        <tr
                            key={idx}
                            className="hover:bg-gray-50 transition-colors border-b"
                        >
                            <td className="py-3 px-4">{r.medicine}</td>
                            <td className="py-3 px-4">
                                {r.prescriptionUrl ? (
                                    <a
                                        href={`http://localhost:5000${r.prescriptionUrl}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 hover:underline"
                                    >
                                        View
                                    </a>

                                ) : (
                                    <span className="text-gray-400">N/A</span>
                                )}
                            </td>
                            <td className="py-3 px-4">
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${r.status === "Pending"
                                            ? "bg-yellow-100 text-yellow-600"
                                            : r.status === "Approved"
                                                ? "bg-green-100 text-green-600"
                                                : "bg-red-100 text-red-600"
                                        }`}
                                >
                                    {r.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
