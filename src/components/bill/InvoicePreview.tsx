import { useBill } from "../../context/BillContext";
import { downloadInvoicePDF } from "../../utils/pdfGenerator";

function InvoicePreview() {
  const { bill } = useBill();

  const handlePrint = () => {
    window.print();
  };

  // Guard values against undefined/null
  const totalHours = bill.totalHours || 0;
  const hourlyRate = bill.hourlyRate || 0;
  const advancePaid = bill.advancePaid || 0;

  // Simplified Calculations
  const baseAmount = totalHours * hourlyRate;
  const balanceAmount = baseAmount - advancePaid;

  return (
    <div className="mt-8 space-y-6">
      {/* 1. Printable Container */}
      <div id="invoice" className="bg-white shadow-xl rounded-2xl p-8">
        {/* Dynamic Header */}
        <h1 className="text-4xl font-bold text-center text-yellow-600">
          {bill.companyName || "Equipment Rental Service"}
        </h1>
        <p className="text-center text-gray-500 mb-6 font-medium">
          Equipment Rental Invoice
        </p>

        {/* Invoice Meta Bar */}
        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl mb-6 text-sm md:text-base">
          <p>
            <strong>Invoice No:</strong> {bill.invoiceNumber || "N/A"}
          </p>
          <p>
            <strong>Date:</strong> {bill.createdAt || new Date().toLocaleDateString()}
          </p>
        </div>

        <hr className="mb-6" />

        {/* Company & Client Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="font-bold text-lg mb-2 text-yellow-600">Company Details</h2>
            <p><strong>Company:</strong> {bill.companyName}</p>
            <p><strong>Owner:</strong> {bill.ownerName}</p>
            <p><strong>Phone:</strong> {bill.companyPhone}</p>
            <p><strong>Address:</strong> {bill.companyAddress}</p>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-2 text-yellow-600">Client Details</h2>
            <p><strong>Client:</strong> {bill.clientName}</p>
            <p><strong>Phone:</strong> {bill.clientPhone}</p>
            <p><strong>Site:</strong> {bill.siteAddress}</p>
            <p><strong>Village:</strong> {bill.village}</p>
            <p><strong>District:</strong> {bill.district}</p>
            <p><strong>State:</strong> {bill.state}</p>
          </div>
        </div>

        <hr className="my-6" />

        {/* Vehicle & Time Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="font-bold text-lg mb-2 text-yellow-600">Vehicle Details</h2>
            <p><strong>Vehicle:</strong> {bill.vehicleType}</p>
            <p><strong>Number:</strong> {bill.vehicleNumber}</p>
            <p><strong>Operator:</strong> {bill.operatorName}</p>
            <p><strong>Operator Phone:</strong> {bill.operatorPhone}</p>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-2 text-yellow-600">Time Details</h2>
            <p><strong>Work Date:</strong> {bill.workDate}</p>
            <p><strong>Start:</strong> {bill.startTime}</p>
            <p><strong>End:</strong> {bill.endTime}</p>
            <p><strong>Total Hours:</strong> {totalHours.toFixed(2)} hrs</p>
          </div>
        </div>

        <hr className="my-6" />

        {/* Financial Calculation Table */}
        <table className="w-full border text-left rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-yellow-500 text-white">
              <th className="border p-3">Description</th>
              <th className="border p-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">
                Base Amount ({totalHours.toFixed(2)} hrs × ₹{hourlyRate}/hr)
              </td>
              <td className="border p-3 text-right">
                ₹ {baseAmount.toFixed(2)}
              </td>
            </tr>

            <tr>
              <td className="border p-3">Advance Paid</td>
              <td className="border p-3 text-right text-red-600 font-semibold">
                - ₹ {advancePaid.toFixed(2)}
              </td>
            </tr>

            <tr className="bg-yellow-200 font-bold text-lg">
              <td className="border p-3">Balance Amount</td>
              <td className="border p-3 text-right text-green-700">
                ₹ {balanceAmount.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Signatures */}
        <div className="mt-16 flex justify-between items-end">
          <div>
            <p className="font-semibold">Customer Signature</p>
            <div className="border-b-2 border-gray-400 w-48 mt-12"></div>
          </div>

          <div className="text-right">
            <p className="font-semibold">Authorized Signature</p>
            <div className="border-b-2 border-gray-400 w-48 mt-12 ml-auto"></div>
          </div>
        </div>
      </div>

      {/* 2. Action Buttons (Outside printable area) */}
      <div className="flex flex-wrap justify-center gap-4 print:hidden">
        <button
          onClick={handlePrint}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all"
        >
          🖨️ Print Invoice
        </button>
        <button
          onClick={() => downloadInvoicePDF("invoice")}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all"
        >
          📥 Download PDF
        </button>
      </div>
    </div>
  );
}

export default InvoicePreview;