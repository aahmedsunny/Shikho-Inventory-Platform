import { useMemo, useState } from "react";

export default function SalesTrackingAgents() {
  // Mock data for agent-side sales tracking
  const [rows, setRows] = useState([
    {
      code: "SHK-2025-00123",
      product: "HSC ’27 – Physics",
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
      product: "HSC ’27 – Chemistry",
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
      product: "SSC ’26 – Biology",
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

  function markAsSold() {
    if (!selected.size) return;
    setRows((rs) =>
      rs.map((r) =>
        selected.has(r.code) && r.status === "Available"
          ? { ...r, status: "Sold", soldAt: new Date().toISOString().slice(0, 10), paymentStatus: "Collected" }
          : r
      )
    );
    setSelected(new Set());
  }

  function markAsRedeemed() {
    if (!selected.size) return;
    setRows((rs) =>
      rs.map((r) =>
        selected.has(r.code) && (r.status === "Sold" || r.status === "Redeemed")
          ? { ...r, status: "Redeemed", redeemedAt: new Date().toISOString().slice(0, 10) }
          : r
      )
    );
    setSelected(new Set());
  }

  function exportCSV() {
    const header = [
      "Code",
      "Product",
      "Price",
      "Status",
      "Agent",
      "Student",
      "Sold At",
      "Redeemed At",
      "Payment Status",
      "Notes",
    ];
    const lines = [header.join(",")].concat(
      filtered.map((r) =>
        [r.code, r.product, r.price, r.status, r.agent, r.student, r.soldAt, r.redeemedAt, r.paymentStatus, r.notes]
          .map((x) => `"${String(x).replaceAll('"', '""')}"`)
          .join(",")
      )
    );
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sales-tracking-${filters.from}_to_${filters.to}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Sales Tracking (Agents)</h1>
        <div className="flex gap-2">
          <button onClick={markAsSold} className="bg-blue-600 text-white rounded px-3 py-2 text-sm">Mark as Sold</button>
          <button onClick={markAsRedeemed} className="bg-green-600 text-white rounded px-3 py-2 text-sm">Mark as Redeemed</button>
          <button onClick={exportCSV} className="bg-gray-800 text-white rounded px-3 py-2 text-sm">Export CSV</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Assigned (Network)</p>
          <h3 className="text-2xl font-bold">{kpis.totalAssigned}</h3>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Sold</p>
          <h3 className="text-2xl font-bold">{kpis.sold}</h3>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Redeemed</p>
          <h3 className="text-2xl font-bold">{kpis.redeemed}</h3>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Available</p>
          <h3 className="text-2xl font-bold">{kpis.available}</h3>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 text-center">
          <p className="text-gray-500">Shikho Voucher (65% of Gross)</p>
          <h3 className="text-2xl font-bold">৳{kpis.shikhoVoucher.toLocaleString()}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow p-4 mb-4 grid grid-cols-6 gap-3">
        <input
          placeholder="Search code, product, agent, student"
          value={filters.q}
          onChange={(e) => setFilters({ ...filters, q: e.target.value })}
          className="border rounded p-2 col-span-2"
        />
        <select className="border rounded p-2" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select className="border rounded p-2" value={filters.agent} onChange={(e) => setFilters({ ...filters, agent: e.target.value })}>
          {agents.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
        <input type="date" className="border rounded p-2" value={filters.from} onChange={(e) => setFilters({ ...filters, from: e.target.value })} />
        <input type="date" className="border rounded p-2" value={filters.to} onChange={(e) => setFilters({ ...filters, to: e.target.value })} />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow p-6 overflow-auto">
        <table className="w-full text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border w-10"></th>
              <th className="p-2 border">Code</th>
              <th className="p-2 border">Product</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Agent</th>
              <th className="p-2 border">Student</th>
              <th className="p-2 border">Sold At</th>
              <th className="p-2 border">Redeemed At</th>
              <th className="p-2 border">Payment</th>
              <th className="p-2 border">Notes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.code} className="hover:bg-gray-50">
                <td className="p-2 border text-center">
                  <input type="checkbox" checked={selected.has(r.code)} onChange={() => toggleSelect(r.code)} />
                </td>
                <td className="p-2 border font-mono">{r.code}</td>
                <td className="p-2 border">{r.product}</td>
                <td className="p-2 border">৳{r.price.toLocaleString()}</td>
                <td className="p-2 border">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      r.status === "Available" ? "bg-gray-100 text-gray-700" : r.status === "Sold" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="p-2 border">{r.agent}</td>
                <td className="p-2 border">{r.student}</td>
                <td className="p-2 border">{r.soldAt}</td>
                <td className="p-2 border">{r.redeemedAt}</td>
                <td className="p-2 border">{r.paymentStatus}</td>
                <td className="p-2 border">{r.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / Helper */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl shadow p-4">
          <h4 className="font-semibold mb-1">Week 3 Auto-Report Preview</h4>
          <p className="text-sm text-gray-600">Gross Sales (filtered): ৳{filtered.reduce((s, r) => (r.status !== "Available" ? s + r.price : s), 0).toLocaleString()}</p>
          <p className="text-sm text-gray-600">Shikho Voucher (65%): ৳{Math.round(filtered.reduce((s, r) => (r.status !== "Available" ? s + r.price : s), 0) * 0.65).toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-4">
          <h4 className="font-semibold mb-1">Guidance</h4>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Use filters to generate the Week‑3 report scope.</li>
            <li>Select rows and use action buttons for quick updates.</li>
            <li>Export CSV to share with sub‑distributors/Exim.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
