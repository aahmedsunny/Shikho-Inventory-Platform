import { useState } from "react";

export default function InventoryAllocation() {
  // Mock org tree
  const [tree, setTree] = useState({
    shikho: {
      name: "Shikho",
      assigned: 5000,
      allocated: 5000,
      remaining: 0,
      children: {
        exim: {
          name: "Exim (Core Distributor)",
          assigned: 5000,
          allocated: 3200,
          remaining: 1800,
          children: {
            startech: {
              name: "StarTech (Retailer)",
              assigned: 1600,
              allocated: 1100,
              remaining: 500,
              children: {
                agentA: { name: "Agent A", assigned: 600, allocated: 520, remaining: 80 },
                agentB: { name: "Agent B", assigned: 1000, allocated: 580, remaining: 420 },
              },
            },
            ryans: {
              name: "Ryans (Retailer)",
              assigned: 1400,
              allocated: 900,
              remaining: 500,
              children: {
                agentC: { name: "Agent C", assigned: 700, allocated: 420, remaining: 280 },
                agentD: { name: "Agent D", assigned: 700, allocated: 480, remaining: 220 },
              },
            },
            others: {
              name: "Other Retailers",
              assigned: 2000,
              allocated: 1200,
              remaining: 800,
              children: {
                agentE: { name: "Agent E", assigned: 1000, allocated: 700, remaining: 300 },
                agentF: { name: "Agent F", assigned: 1000, allocated: 500, remaining: 500 },
              },
            },
          },
        },
      },
    },
  });

  const [expanded, setExpanded] = useState({ shikho: true, exim: true, startech: true, ryans: true, others: false });
  const [selectedPath, setSelectedPath] = useState(["shikho", "exim"]);

  // Allocation form state
  const [from, setFrom] = useState("exim");
  const [to, setTo] = useState("startech");
  const [units, setUnits] = useState(100);
  const [logs, setLogs] = useState([
    { time: "21 Aug 2025", from: "Exim", to: "StarTech", units: 200 },
    { time: "19 Aug 2025", from: "Exim", to: "Ryans", units: 150 },
  ]);

  function toggle(nodeKey) {
    setExpanded((s) => ({ ...s, [nodeKey]: !s[nodeKey] }));
  }

  function progressBar(allocated, assigned) {
    const pct = Math.min(100, Math.round((allocated / Math.max(1, assigned)) * 100));
    return (
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="bg-blue-500 h-2 rounded-full" style={{ width: pct + "%" }} />
      </div>
    );
  }

  function Node({ path, nodeKey, node }) {
    const isParent = !!node.children;
    const isSelected = selectedPath.join("/") === path.join("/");
    return (
      <div className="ml-4">
        <div
          onClick={() => setSelectedPath(path)}
          className={`flex items-center gap-2 p-2 rounded cursor-pointer ${isSelected ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"}`}
        >
          {isParent && (
            <button onClick={(e) => { e.stopPropagation(); toggle(nodeKey); }} className="w-6 h-6 grid place-items-center rounded border text-xs">
              {expanded[nodeKey] ? "-" : "+"}
            </button>
          )}
          <div className="flex-1">
            <div className="font-medium">{node.name}</div>
            <div className="text-xs text-gray-500 flex gap-3">
              <span>Assigned: {node.assigned}</span>
              <span>Allocated: {node.allocated}</span>
              <span>Remaining: {node.remaining}</span>
            </div>
            <div className="mt-1">{progressBar(node.allocated, node.assigned)}</div>
          </div>
        </div>
        {isParent && expanded[nodeKey] && (
          <div className="ml-4 border-l pl-3">
            {Object.entries(node.children).map(([k, child]) => (
              <Node key={k} path={[...path, k]} nodeKey={k} node={child} />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Resolve selected node for details panel
  function getNodeByPath(path) {
    let cur = tree;
    for (const key of path) {
      cur = cur[key]?.children ? cur[key] : cur[key];
    }
    return path.reduce((acc, key, idx) => {
      if (idx === 0) return tree[key];
      return acc.children?.[key] || acc;
    }, tree[path[0]]);
  }

  const selectedNode = getNodeByPath(selectedPath);

  function handleAllocate() {
    if (!units || units <= 0) return;
    // For mock: just append a log and reset
    setLogs((l) => [{ time: new Date().toLocaleDateString("en-GB"), from, to, units: Number(units) }, ...l]);
    setUnits(100);
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Shikho Platform</h2>
        <nav className="space-y-2">
          <button className="w-full text-left text-gray-700">Dashboard</button>
          <button className="w-full text-left text-gray-700">Inventory Assignment</button>
          <button className="w-full text-left text-blue-600 font-semibold">Allocation</button>
          <button className="w-full text-left text-gray-700">Sales Tracking</button>
          <button className="w-full text-left text-gray-700">Settlement</button>
          <button className="w-full text-left text-gray-700">Compliance</button>
        </nav>
        <div className="mt-6 text-xs text-gray-500">Tip: You can drag & drop in a future iteration. For now, use the Allocate Units form.</div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 grid grid-cols-12 gap-6">
        {/* Left: Tree View */}
        <section className="col-span-5 bg-white rounded-2xl shadow p-6 overflow-auto max-h-[80vh]">
          <h3 className="text-lg font-bold mb-4">Hierarchy</h3>
          <Node path={["shikho"]} nodeKey="shikho" node={tree.shikho} />
        </section>

        {/* Right: Details & Allocation */}
        <section className="col-span-7 space-y-6">
          {/* Stock Panel */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-lg font-bold mb-2">Stock Overview – {selectedNode?.name}</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-gray-500">Assigned</p>
                <p className="text-2xl font-bold">{selectedNode?.assigned ?? 0}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-gray-500">Allocated</p>
                <p className="text-2xl font-bold">{selectedNode?.allocated ?? 0}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-gray-500">Remaining</p>
                <p className="text-2xl font-bold">{selectedNode?.remaining ?? 0}</p>
              </div>
            </div>
          </div>

          {/* Allocation Form */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-lg font-bold mb-4">Allocate Units</h3>
            <div className="grid grid-cols-4 gap-3">
              <select className="border rounded p-2" value={from} onChange={(e) => setFrom(e.target.value)}>
                <option value="exim">Exim</option>
              </select>
              <select className="border rounded p-2" value={to} onChange={(e) => setTo(e.target.value)}>
                <option value="startech">StarTech</option>
                <option value="ryans">Ryans</option>
                <option value="others">Other Retailers</option>
              </select>
              <input className="border rounded p-2" type="number" value={units} onChange={(e) => setUnits(e.target.value)} placeholder="Units" />
              <button onClick={handleAllocate} className="bg-blue-600 text-white rounded px-4">Allocate</button>
            </div>
            <p className="text-xs text-gray-500 mt-2">Future: drag a node from the left tree into a target retailer/agent to allocate visually.</p>
          </div>

          {/* Recent Allocations */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-lg font-bold mb-3">Recent Allocations</h3>
            <table className="w-full text-left border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">From</th>
                  <th className="p-2 border">To</th>
                  <th className="p-2 border">Units</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((r, i) => (
                  <tr key={i}>
                    <td className="p-2 border">{r.time}</td>
                    <td className="p-2 border">{r.from}</td>
                    <td className="p-2 border">{r.to}</td>
                    <td className="p-2 border">{r.units}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
