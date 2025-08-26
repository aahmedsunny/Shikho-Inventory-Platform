export default function InventoryDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Shikho Platform</h2>
        <nav className="space-y-4">
          <button className="w-full text-left font-medium text-gray-700">Dashboard</button>
          <button className="w-full text-left font-medium text-gray-700">Inventory Assignment</button>
          <button className="w-full text-left font-medium text-gray-700">Allocation</button>
          <button className="w-full text-left font-medium text-gray-700">Sales Tracking</button>
          <button className="w-full text-left font-medium text-gray-700">Settlement</button>
          <button className="w-full text-left font-medium text-gray-700">Compliance</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header KPIs */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl shadow p-4 text-center">
            <p className="text-gray-500">Total Licenses Assigned</p>
            <h3 className="text-2xl font-bold">5,000</h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-4 text-center">
            <p className="text-gray-500">Licenses Redeemed</p>
            <h3 className="text-2xl font-bold">3,200</h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-4 text-center">
            <p className="text-gray-500">Remaining Inventory</p>
            <h3 className="text-2xl font-bold">1,800</h3>
          </div>
          <div className="bg-white rounded-2xl shadow p-4 text-center">
            <p className="text-gray-500">Total Value Sold</p>
            <h3 className="text-2xl font-bold">৳32M</h3>
          </div>
        </div>

        {/* Inventory Assignment */}
        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-lg font-bold mb-4">Inventory Assignment</h2>
          <div className="flex space-x-4 mb-4">
            <input type="text" placeholder="Course / Product" className="border rounded p-2 flex-1" />
            <input type="number" placeholder="Units" className="border rounded p-2 w-32" />
            <button className="bg-blue-500 text-white rounded px-4">Assign</button>
          </div>
          <table className="w-full text-left border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Batch ID</th>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Units</th>
                <th className="p-2 border">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border">INV-2025-001</td>
                <td className="p-2 border">01 Aug 2025</td>
                <td className="p-2 border">1,000</td>
                <td className="p-2 border text-green-600">Assigned</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Sales Tracking */}
        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-lg font-bold mb-4">Sales Tracking</h2>
          <table className="w-full text-left border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Code</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Redeemed By</th>
                <th className="p-2 border">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border">SHK-2025-00123</td>
                <td className="p-2 border text-green-600">Redeemed</td>
                <td className="p-2 border">Student #A102</td>
                <td className="p-2 border">15 Aug 2025</td>
              </tr>
              <tr>
                <td className="p-2 border">SHK-2025-00124</td>
                <td className="p-2 border text-yellow-600">Available</td>
                <td className="p-2 border">-</td>
                <td className="p-2 border">-</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Settlement */}
        <section className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold mb-4">Settlement Workflow</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Week 3: Auto-report generated (Aggregated Sales)</li>
            <li>Voucher issued to Exim (Backdated to 1st day of month)</li>
            <li>Week 4: Payment Reminder → Exim remits due amount</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
