import type { ChangeEvent } from "react";
import { useMemo } from "react";
import { useBill } from "../../context/BillContext";

function Charges() {
  const { bill, setBill } = useBill();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setBill((prev) => ({
      ...prev,
      [name]: Number(value),
    }));
  };

  const totalAmount = useMemo(() => {
    return bill.totalHours * bill.hourlyRate;
  }, [bill.totalHours, bill.hourlyRate]);

  const balanceAmount = useMemo(() => {
    return totalAmount - bill.advancePaid;
  }, [totalAmount, bill.advancePaid]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        💰 Charges
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="font-semibold">
            Hourly Rate (₹)
          </label>

          <input
            type="number"
            name="hourlyRate"
            value={bill.hourlyRate}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 mt-2"
          />
        </div>

        <div>
          <label className="font-semibold">
            Advance Paid (₹)
          </label>

          <input
            type="number"
            name="advancePaid"
            value={bill.advancePaid}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 mt-2"
          />
        </div>

      </div>

      <div className="mt-8 bg-yellow-100 rounded-xl p-6">

        <div className="flex justify-between text-lg mb-4">
          <span>Total Hours</span>
          <span>{bill.totalHours.toFixed(2)} hrs</span>
        </div>

        <div className="flex justify-between text-lg mb-4">
          <span>Total Amount</span>
          <span>₹ {totalAmount.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-lg mb-4">
          <span>Advance Paid</span>
          <span>₹ {bill.advancePaid.toFixed(2)}</span>
        </div>

        <hr className="my-4" />

        <div className="flex justify-between text-2xl font-bold text-green-700">
          <span>Balance Amount</span>
          <span>₹ {balanceAmount.toFixed(2)}</span>
        </div>

      </div>
    </div>
  );
}

export default Charges;