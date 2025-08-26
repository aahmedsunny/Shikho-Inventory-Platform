import { useMemo, useState } from "react";

export default function SalesTrackingAgents() {
  // Mock data for agent-side sales tracking
  const [rows, setRows] = useState([
    {
      code: "SHK-2025-00123",
      product: "HSC '27 – Physics",
      price: 10000,
      status: "Redeemed",
      agent: "Agent A",
      student: "S-102 (017XX…)",
      soldAt: "2025-08-12",
      redeemedAt: "2025-08-12",
      paymentStatus: "Collected",
      notes: "—",
    },
    {
      code: "SHK-2025-00124",
      product: "HSC '27 – Chemistry",
      price: 10000,
      status: "Sold",
      agent: "Agent B",
      student: "S-119 (018XX…)",
      soldAt: "2025-08-14",
      redeemedAt: "—",
      paymentStatus: "Pending",
      notes: "Student to redeem tonight",
    },
    {
      code: "SHK-2025-00125",
      product: "SSC '26 – Biology",
      price: 10000,
      status: "Available",
      agent: "Agent C",
      student: "—",
      soldAt: "—",
      redeemedAt: "—",
      paymentStatus: "—",
      notes: "In store",
    },
    {
      code: "SHK-2025-00126",
      product: "Admission – Engg Bundle",
      price: 10000,
      status: "Sold",
      agent: "Agent D",
      student: "S-221 (016XX…)",
      soldAt: "2025-08-19",
      redeemedAt: "—",
      paymentStatus: "Collected",
      notes: "—",
    },
  ]);

  const [filters, setFilters] = useState({
    q: "",
    status: "All",
    agent: "All",
    from: "2025-08-01",
    to: "2025-08-31",
  });
  const [selected, setSelected] = useState(new Set());

  const kpis = useMemo(() => {
    const totalAssigned = 500; // mock for agent network this month
    const sold = rows.filter((r) => r.status === "Sold" || r.status === "Redeemed").length;
    const redeemed = rows.filter((r) => r.status === "Redeemed").length;
    const available = rows.filter((r) => r.status === "Available").length;
    const gross = rows.reduce((sum, r) => (r.status !== "Available" ? sum + r.price : sum), 0);
    const shikhoVoucher = Math.round(gross * 0.65);
    return { totalAssigned, sold, redeemed, available, gross, shikhoVoucher };
  }, [rows]);

  const agents = useMemo(() => ["All", ...Array.from(new Set(rows.map((r) => r.agent)))], [rows]);
  const statuses = ["All", "Available", "Sold", "Redeemed"];

  const filtered = rows.filter((r) => {
    const matchQ = filters.q
      ? [r.code, r.product, r.agent, r.student].join(" ").toLowerCase().includes(filters.q.toLowerCase())
      : true;
    const matchStatus = filters.status === "All" ? true : r.status === filters.status;
    const matchAgent = filters.agent === "All" ? true : r.agent === filters.agent;
    // naive date filter on soldAt when status indicates movement
    const inRange = (() => {
      const d = r.soldAt && r.soldAt !== "—" ? new Date(r.soldAt) : null;
      if (!d) return true;
      return d >= new Date(filters.from) && d <= new Date(filters.to);
    })();
    return matchQ && matchStatus && matchAgent && inRange;
  });

  function toggleSelect(code) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code); else next.add(code);
      return next;
    });
  }

  function getStatusColor(status) {
    switch (status) {
      case "Available": return "bg-green-100 text-green-800";
      case "Sold": return "bg-yellow-100 text-yellow-800";
      case "Redeemed": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  }

  function getPaymentColor(status) {
    switch (status) {
      case "Collected": return "bg-green-100 text-green-800";
      case "Pending": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold mb-6">Sales Tracking - Agents</h1>

      {/* KPIs */}
      <section className="grid grid-cols-6 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-gray-500 text-sm">Total Assigned</p>
          <p className="text-2xl font-bold">{kpis.totalAssigned}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-gray-500 text-sm">Sold</p>
          <p className="text-2xl font-bold text-yellow-600">{kpis.sold}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-gray-500 text-sm">Redeemed</p>
          <p className="text-2xl font-bold text-blue-600">{kpis.redeemed}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-gray-500 text-sm">Available</p>
          <p className="text-2xl font-bold text-green-600">{kpis.available}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-gray-500 text-sm">Gross Value</p>
          <p className="text-2xl font-bold">৳{kpis.gross.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-gray-500 text-sm">Shikho Voucher</p>
          <p className="text-2xl font-bold text-purple-600">৳{kpis.shikhoVoucher.toLocaleString()}</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Filters</h2>
        <div className="grid grid-cols-5 gap-4">
          <input
            type="text"
            placeholder="Search codes, products, agents..."
            className="border rounded p-2"
            value={filters.q}
            onChange={(e) => setFilters(f => ({ ...f, q: e.target.value }))}
          />
          <select
            className="border rounded p-2"
            value={filters.status}
            onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}
          >
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select
            className="border rounded p-2"
            value={filters.agent}
            onChange={(e) => setFilters(f => ({ ...f, agent: e.target.value }))}
          >
            {agents.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          <input
            type="date"
            className="border rounded p-2"
            value={filters.from}
            onChange={(e) => setFilters(f => ({ ...f, from: e.target.value }))}
          />
          <input
            type="date"
            className="border rounded p-2"
            value={filters.to}
            onChange={(e) => setFilters(f => ({ ...f, to: e.target.value }))}
          />
        </div>
      </section>

      {/* Data Table */}
      <section className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Sales Data</h2>
          <p className="text-sm text-gray-500 mt-1">Showing {filtered.length} of {rows.length} records</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4">
                  <input
                    type="checkbox"
                    checked={selected.size === filtered.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelected(new Set(filtered.map(r => r.code)));
                      } else {
                        setSelected(new Set());
                      }
                    }}
                  />
                </th>
                <th className="p-4">Code</th>
                <th className="p-4">Product</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Agent</th>
                <th className="p-4">Student</th>
                <th className="p-4">Sold At</th>
                <th className="p-4">Redeemed At</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Notes</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selected.has(row.code)}
                      onChange={() => toggleSelect(row.code)}
                    />
                  </td>
                  <td className="p-4 font-mono text-sm">{row.code}</td>
                  <td className="p-4">{row.product}</td>
                  <td className="p-4">৳{row.price.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="p-4">{row.agent}</td>
                  <td className="p-4 text-sm">{row.student}</td>
                  <td className="p-4 text-sm">{row.soldAt}</td>
                  <td className="p-4 text-sm">{row.redeemedAt}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentColor(row.paymentStatus)}`}>
                      {row.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4 text-sm">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
