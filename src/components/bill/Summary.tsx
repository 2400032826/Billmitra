import { useBill } from "../../context/BillContext";

function Summary() {
  const { bill } = useBill();

  const totalAmount = bill.totalHours * bill.hourlyRate;
  const balanceAmount = totalAmount - bill.advancePaid;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        📋 Bill Summary
      </h2>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Total Hours</span>
          <span>{bill.totalHours.toFixed(2)} hrs</span>
        </div>

        <div className="flex justify-between">
          <span>Hourly Rate</span>
          <span>₹ {bill.hourlyRate}</span>
        </div>

        <div className="flex justify-between">
          <span>Total Amount</span>
          <span>₹ {totalAmount.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Advance Paid</span>
          <span>₹ {bill.advancePaid.toFixed(2)}</span>
        </div>

        <hr />

        <div className="flex justify-between text-2xl font-bold text-green-700">
          <span>Balance Amount</span>
          <span>₹ {balanceAmount.toFixed(2)}</span>
        </div>

      </div>
    </div>
  );
}

export default Summary;