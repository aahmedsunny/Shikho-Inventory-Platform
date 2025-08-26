import { useState } from "react";

export default function SalesTracking() {
  const [sales, setSales] = useState([
    { code: "SHK-2025-00123", status: "Redeemed", student: "Student #A102", date: "15 Aug 2025" },
    { code: "SHK-2025-00124", status: "Available", student: "-", date: "-" },
    { code: "SHK-2025-00125", status: "Redeemed", student: "Student #B210", date: "18 Aug 2025" },
  ]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Shikho Platform</h2>
        <nav className="space-y-2">
          <button className="w-full text-left text-gray-700">Dashboard</button>
          <button className="w-full text-left text-gray-700">Inventory Assignment</button>
          <button className="w-full text-left text-gray-700">Allocation</button>
          <button className="w-full text-left text-blue-600 font-semibold">Sales Tracking</button>
          <button className="w-full text-left text-gray-700">Settlement</button>
          <button className="w-full text-left text-gray-700">Compliance</button>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">
        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Sales Tracking (Agents)</h2>
          <table className="w-full text-left border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Code</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Redeemed By</th>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s, i) => (
                <tr key={i}>
                  <td className="p-2 border">{s.code}</td>
                  <td className={`p-2 border ${s.status === "Redeemed" ? "text-green-600" : "text-yellow-600"}`}>{s.status}</td>
                  <td className="p-2 border">{s.student}</td>
                  <td className="p-2 border">{s.date}</td>
                  <td className="p-2 border">
                    {s.status === "Available" && (
                      <button className="bg-blue-500 text-white rounded px-3 py-1 text-sm">Mark as Sold</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
