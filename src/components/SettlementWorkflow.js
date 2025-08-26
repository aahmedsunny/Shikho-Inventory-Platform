import { useMemo, useState } from "react";

export default function SettlementWorkflow() {
  const [sales, setSales] = useState([
    { agent: "Agent A", subDistributor: "StarTech", units: 50, gross: 500000 },
    { agent: "Agent B", subDistributor: "StarTech", units: 30, gross: 300000 },
    { agent: "Agent C", subDistributor: "Ryans", units: 40, gross: 400000 },
    { agent: "Agent D", subDistributor: "Ryans", units: 20, gross: 200000 },
  ]);

  const totals = useMemo(() => {
    const gross = sales.reduce((sum, s) => sum + s.gross, 0);
    return { gross, shikhoVoucher: Math.round(gross * 0.65) };
  }, [sales]);

  function generateVoucher() {
    alert(`Voucher Generated: ৳${totals.shikhoVoucher.toLocaleString()} (Backdated to 1st of Month)`);
  }

  function downloadInvoice() {
    alert("Invoice PDF downloaded (mock).");
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold mb-6">Settlement Workflow</h1>

      {/* Week 3 Auto Report */}
      <section className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Week 3 Auto-Report</h2>
        <table className="w-full text-left border mb-4">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Agent</th>
              <th className="p-2 border">Sub-Distributor</th>
              <th className="p-2 border">Units Sold</th>
              <th className="p-2 border">Gross Sale Value</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s, i) => (
              <tr key={i}>
                <td className="p-2 border">{s.agent}</td>
                <td className="p-2 border">{s.subDistributor}</td>
                <td className="p-2 border">{s.units}</td>
                <td className="p-2 border">৳{s.gross.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="font-bold bg-gray-50">
              <td className="p-2 border" colSpan={3}>Total</td>
              <td className="p-2 border">৳{totals.gross.toLocaleString()}</td>
            </tr>
          </tfoot>
        </table>
        <p className="text-gray-600">Expected Shikho Voucher Value (65%): <strong>৳{totals.shikhoVoucher.toLocaleString()}</strong></p>
      </section>

      {/* Voucher Generation */}
      <section className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Voucher Generation</h2>
        <p className="text-gray-600 mb-4">Auto-generated backdated to 1st day of month.</p>
        <div className="flex gap-4">
          <button onClick={generateVoucher} className="bg-blue-600 text-white px-4 py-2 rounded">Generate Voucher</button>
          <button onClick={downloadInvoice} className="bg-gray-700 text-white px-4 py-2 rounded">Download Invoice (PDF)</button>
        </div>
      </section>

      {/* Week 4 Reminder */}
      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Week 4 Reminder</h2>
        <p className="text-gray-600 mb-2">Notification to Exim:</p>
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <p className="text-yellow-800 font-medium">Remit ৳{totals.shikhoVoucher.toLocaleString()} by 28th</p>
        </div>
      </section>
    </div>
  );
}
