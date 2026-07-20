import { useEffect, useState } from "react";

function Dashboard() {
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("invoices") || "[]");
    setInvoices(data);
  }, []);

  const totalInvoices = invoices.length;

  const totalRevenue = invoices.reduce(
    (sum, invoice) => sum + (invoice.totalAmount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        📊 Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">
            Total Invoices
          </h2>

          <p className="text-4xl font-bold text-blue-600 mt-4">
            {totalInvoices}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">
            Total Revenue
          </h2>

          <p className="text-4xl font-bold text-green-600 mt-4">
            ₹ {totalRevenue}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">
            Average Bill
          </h2>

          <p className="text-4xl font-bold text-yellow-600 mt-4">
            ₹{" "}
            {totalInvoices
              ? Math.round(totalRevenue / totalInvoices)
              : 0}
          </p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;