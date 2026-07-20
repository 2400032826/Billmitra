import { useEffect, useState } from "react";

function History() {
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("invoices") || "[]");
    setInvoices(data);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">
        Invoice History
      </h1>

      <table className="w-full bg-white shadow rounded-lg">
        <thead>
          <tr className="bg-yellow-500 text-white">
            <th className="p-3">Client</th>
            <th className="p-3">Vehicle</th>
            <th className="p-3">Date</th>
            <th className="p-3">Amount</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id} className="border-b">
              <td className="p-3">{invoice.clientName}</td>
              <td className="p-3">{invoice.vehicleNumber}</td>
              <td className="p-3">{invoice.workDate}</td>
              <td className="p-3">₹ {invoice.totalAmount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;