import { useBill } from "../../context/BillContext";
import type { ChangeEvent } from "react";
function VehicleDetails() {
  const { bill, setBill } = useBill();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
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
        🚜 Vehicle Details
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block font-semibold mb-2">
            Vehicle Type
          </label>

          <select
            name="vehicleType"
            value={bill.vehicleType}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option>JCB</option>
            <option>Tractor</option>
            <option>Harvester</option>
            <option>Crane</option>
            <option>Dozer</option>
            <option>Tipper</option>
            <option>Road Roller</option>
            <option>Forklift</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Vehicle Number
          </label>

          <input
            type="text"
            name="vehicleNumber"
            value={bill.vehicleNumber}
            onChange={handleChange}
            placeholder="KA-36-AB-1234"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Operator Name
          </label>

          <input
            type="text"
            name="operatorName"
            value={bill.operatorName}
            onChange={handleChange}
            placeholder="Operator Name"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Operator Phone
          </label>

          <input
            type="tel"
            name="operatorPhone"
            value={bill.operatorPhone}
            onChange={handleChange}
            placeholder="9876543210"
            className="w-full border rounded-xl p-3"
          />
        </div>

      </div>
    </div>
  );
}

export default VehicleDetails;