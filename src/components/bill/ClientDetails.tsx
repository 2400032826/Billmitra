import type { ChangeEvent } from "react";
import { useBill } from "../../context/BillContext";
function ClientDetails() {
  const { bill, setBill } = useBill();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setBill((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        👤 Client Details
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block font-semibold mb-2">
            Client Name
          </label>
          <input
            type="text"
            name="clientName"
            value={bill.clientName}
            onChange={handleChange}
            placeholder="Enter Client Name"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Client Phone
          </label>
          <input
            type="tel"
            name="clientPhone"
            value={bill.clientPhone}
            onChange={handleChange}
            placeholder="9876543210"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block font-semibold mb-2">
            Site Address
          </label>
          <textarea
            rows={3}
            name="siteAddress"
            value={bill.siteAddress}
            onChange={handleChange}
            placeholder="Enter Site Address"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Village
          </label>
          <input
            type="text"
            name="village"
            value={bill.village}
            onChange={handleChange}
            placeholder="Village"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            District
          </label>
          <input
            type="text"
            name="district"
            value={bill.district}
            onChange={handleChange}
            placeholder="District"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            State
          </label>
          <input
            type="text"
            name="state"
            value={bill.state}
            onChange={handleChange}
            placeholder="State"
            className="w-full border rounded-xl p-3"
          />
        </div>

      </div>
    </div>
  );
}

export default ClientDetails;