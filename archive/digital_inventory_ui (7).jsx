export default function InventoryAssignment() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Shikho Platform</h2>
        <nav className="space-y-4">
          <button className="w-full text-left font-medium text-gray-700">Dashboard</button>
          <button className="w-full text-left font-medium text-blue-600">Inventory Assignment</button>
          <button className="w-full text-left font-medium text-gray-700">Allocation</button>
          <button className="w-full text-left font-medium text-gray-700">Sales Tracking</button>
          <button className="w-full text-left font-medium text-gray-700">Settlement</button>
          <button className="w-full text-left font-medium text-gray-700">Compliance</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Inventory Assignment</h2>

          {/* Form */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <select className="border rounded p-2 col-span-1">
              <option>SSC ’26</option>
              <option>HSC ’27</option>
              <option>Admission</option>
              <option>Skills</option>
            </select>
            <input type="number" placeholder="Units" className="border rounded p-2 col-span-1" />
            <input type="text" placeholder="Price/Unit (৳10,000)" disabled className="border rounded p-2 col-span-1 bg-gray-100" />
            <button className="bg-blue-500 text-white rounded px-4 py-2">Assign Inventory</button>
          </div>

          {/* Generate Codes */}
          <div className="mb-6">
            <button className="bg-green-500 text-white rounded px-4 py-2">Generate ভর্ত্তি কোড</button>
            <button className="ml-4 bg-gray-500 text-white rounded px-4 py-2">Export CSV</button>
            <button className="ml-2 bg-gray-500 text-white rounded px-4 py-2">Export PDF</button>
          </div>

          {/* History Table */}
          <h3 className="text-lg font-semibold mb-2">History of Assigned Inventories</h3>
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
              <tr>
                <td className="p-2 border">INV-2025-002</td>
                <td className="p-2 border">05 Aug 2025</td>
                <td className="p-2 border">500</td>
                <td className="p-2 border text-yellow-600">Pending</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
