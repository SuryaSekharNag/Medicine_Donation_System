import React from 'react';

export default function AuditLog({ logs }) {
  return (
    <div className="overflow-x-auto shadow-lg rounded-lg mt-6">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2 border-b text-left">Event Type</th>
            <th className="px-4 py-2 border-b text-left">User</th>
            <th className="px-4 py-2 border-b text-left">Timestamp</th>
            <th className="px-4 py-2 border-b text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          {logs.length > 0 ? (
            logs.map((log, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-2 border-b font-medium">{log.type}</td>
                <td className="px-4 py-2 border-b">{log.actor}</td>
                <td className="px-4 py-2 border-b text-sm text-gray-600">
                  {new Date(log.timestamp).toLocaleString()}
                </td>
                <td className="px-4 py-2 border-b">{log.description}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="px-4 py-6 text-center text-gray-500 italic"
              >
                No logs available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
