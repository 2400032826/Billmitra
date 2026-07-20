import { useEffect } from "react";
import type { ChangeEvent } from "react";
import { useBill } from "../../context/BillContext";

function CompanyDetails() {
  const { bill, setBill } = useBill();

  // ✅ 1. useEffect stays at the component top level
  useEffect(() => {
    const saved = localStorage.getItem("company");

    if (saved) {
      try {
        const companyData = JSON.parse(saved);
        setBill((prev) => ({
          ...prev,
          ...companyData,
        }));
      } catch (e) {
        console.error("Failed to parse saved company details:", e);
      }
    }
  }, [setBill]);

  // ✅ 2. Clean handleChange handler
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setBill((prev) => ({
      ...prev,
      [name]: value, // Clean object key-value assignment
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">🏢 Company Details</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block font-semibold mb-2">Company Name</label>
          <input
            type="text"
            name="companyName"
            value={bill.companyName || ""}
            onChange={handleChange}
            placeholder="ABC Constructions"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Owner Name</label>
          <input
            type="text"
            name="ownerName"
            value={bill.ownerName || ""}
            onChange={handleChange}
            placeholder="Owner Name"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Company Phone</label>
          <input
            type="tel"
            name="companyPhone"
            value={bill.companyPhone || ""}
            onChange={handleChange}
            placeholder="9876543210"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block font-semibold mb-2">Company Address</label>
          <textarea
            rows={4}
            name="companyAddress"
            value={bill.companyAddress || ""}
            onChange={handleChange}
            placeholder="Enter company address"
            className="w-full border rounded-xl p-3"
          />
        </div>
      </div>
    </div>
  );
}

export default CompanyDetails;