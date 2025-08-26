export default function AllocationScreen() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Shikho Platform</h2>
        <nav className="space-y-4">
          <button className="w-full text-left font-medium text-gray-700">Dashboard</button>
          <button className="w-full text-left font-medium text-gray-700">Inventory Assignment</button>
          <button className="w-full text-left font-medium text-blue-600">Allocation</button>
          <button className="w-full text-left font-medium text-gray-700">Sales Tracking</button>
          <button className="w-full text-left font-medium text-gray-700">Settlement</button>
          <button className="w-full text-left font-medium text-gray-700">Compliance</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Allocation Screen</h2>

          {/* Tree View Hierarchy */}
          <div className="bg-gray-50 p-4 rounded-xl mb-6 border">
            <pre className="text-sm font-mono text-gray-700">
{`Shikho
  └── Exim
       ├── StarTech
       │     ├── Agent A
       │     └── Agent B
       ├── Ryans
       │     ├── Agent C
       │     └── Agent D
       └── Other Retailers...`}
            </pre>
          </div>

          {/* Allocation Form */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <select className="border rounded p-2 col-span-1">
              <option>Select Entity</option>
              <option>StarTech</option>
              <option>Ryans</option>
              <option>Other Retailers</option>
              <option>Agent A</option>
              <option>Agent B</option>
              <option>Agent C</option>
              <option>Agent D</option>
            </select>
            <input type="number" placeholder="Units" className="border rounded p-2 col-span-1" />
            <button className="bg-blue-500 text-white rounded px-4 py-2">Allocate Units</button>
          </div>

          {/* Stock Balances */}
          <h3 className="text-lg font-semibold mb-2">Stock Balances</h3>
          <table className="w-full text-left border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Entity</th>
                <th className="p-2 border">Allocated Units</th>
                <th className="p-2 border">Redeemed</th>
                <th className="p-2 border">Remaining</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border">StarTech</td>
                <td className="p-2 border">1,000</td>
                <td className="p-2 border">600</td>
                <td className="p-2 border">400</td>
              </tr>
              <tr>
                <td className="p-2 border">Ryans</td>
                <td className="p-2 border">800</td>
                <td className="p-2 border">300</td>
                <td className="p-2 border">500</td>
              </tr>
              <tr>
                <td className="p-2 border">Agent A</td>
                <td className="p-2 border">100</td>
                <td className="p-2 border">70</td>
                <td className="p-2 border">30</td>
              </tr>
              <tr>
                <td className="p-2 border">Agent B</td>
                <td className="p-2 border">150</td>
                <td className="p-2 border">50</td>
                <td className="p-2 border">100</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
