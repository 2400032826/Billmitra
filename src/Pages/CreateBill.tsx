import CompanyDetails from "../components/bill/CompanyDetails";
import ClientDetails from "../components/bill/ClientDetails";
import VehicleDetails from "../components/bill/VehicleDetails";
import TimeDetails from "../components/bill/TimeDetails";
import Charges from "../components/bill/Charges";
import Summary from "../components/bill/Summary";
import { useNavigate } from "react-router-dom";
import { useBill } from "../context/BillContext";

function CreateBill() {
  const navigate = useNavigate();
  const { bill } = useBill();

  // ✅ Validation logic placed at component top level
  const validateForm = () => {
    if (!bill.companyName?.trim()) {
      alert("Please enter Company Name");
      return false;
    }

    if (!bill.clientName?.trim()) {
      alert("Please enter Client Name");
      return false;
    }

    if (!bill.vehicleType?.trim()) {
      alert("Please select Vehicle Type");
      return false;
    }

    if (!bill.vehicleNumber?.trim()) {
      alert("Please enter Vehicle Number");
      return false;
    }

    if (!bill.startTime) {
      alert("Please select Start Time");
      return false;
    }

    if (!bill.endTime) {
      alert("Please select End Time");
      return false;
    }

    if ((bill.totalHours || 0) <= 0) {
      alert("Working hours should be greater than 0");
      return false;
    }

    return true;
  };

  const saveInvoice = () => {
    if (!validateForm()) return false;

    const invoice = {
      ...bill,
      id: Date.now(),
      invoiceNumber: `INV-${Date.now()}`,
      createdAt: new Date().toLocaleString(),
    };

    const invoices = JSON.parse(localStorage.getItem("invoices") || "[]");
    invoices.push(invoice);
    localStorage.setItem("invoices", JSON.stringify(invoices));

    alert("✅ Invoice Saved Successfully!");
    return true;
  };

  const handleSaveAndNavigate = () => {
    const isSaved = saveInvoice();
    if (isSaved) {
      navigate("/invoice");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            🚜 Create Equipment Bill
          </h1>
          <div className="flex gap-3">
            <button
              onClick={saveInvoice}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-lg font-bold shadow-md transition-all"
            >
              💾 Save Invoice
            </button>
            <button
              onClick={handleSaveAndNavigate}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-lg font-bold shadow-md transition-all"
            >
              📄 Save & View Invoice
            </button>
          </div>
        </div>

        {/* Bill Form Sections */}
        <div className="space-y-8">
          <CompanyDetails />
          <ClientDetails />
          <VehicleDetails />
          <TimeDetails />
          <Charges />
          <Summary />

          {/* Bottom Generate Invoice Action */}
          <div className="flex justify-center pt-4">
            <button
              onClick={() => navigate("/invoice")}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg transition-all"
            >
              📄 Generate Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateBill;