import { useBill } from "../../context/BillContext";
import { useMemo, useEffect } from "react";
import type { ChangeEvent } from "react";

function TimeDetails() {
  const { bill, setBill } = useBill();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setBill((prev) => ({
      ...prev,
      [name]: name === "breakMinutes" ? (value === "" ? 0 : Math.max(0, Number(value))) : value,
    }));
  };

  // 1. Derive total hours dynamically
  const totalHours = useMemo(() => {
    if (!bill.startTime || !bill.endTime) return 0;

    const toMinutes = (time: string) => {
      const [h, m] = time.split(":").map(Number);
      if (isNaN(h) || isNaN(m)) return 0;
      return h * 60 + m;
    };

    let start = toMinutes(bill.startTime);
    let end = toMinutes(bill.endTime);

    // Handle overnight work (e.g., 10:00 PM to 6:00 AM)
    if (end < start) {
      end += 24 * 60;
    }

    const totalMinutes = end - start - (Number(bill.breakMinutes) || 0);

    return Math.max(0, totalMinutes / 60);
  }, [bill.startTime, bill.endTime, bill.breakMinutes]);

  // 2. Sync computed totalHours into global BillContext state
  useEffect(() => {
    setBill((prev) => {
      if (prev.totalHours === totalHours) return prev; // Avoid unnecessary state updates
      return {
        ...prev,
        totalHours,
      };
    });
  }, [totalHours, setBill]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">⏰ Time Details</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="font-semibold block mb-2">Work Date</label>
          <input
            type="date"
            name="workDate"
            value={bill.workDate || ""}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="font-semibold block mb-2">Start Time</label>
          <input
            type="time"
            name="startTime"
            value={bill.startTime || ""}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="font-semibold block mb-2">End Time</label>
          <input
            type="time"
            name="endTime"
            value={bill.endTime || ""}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="font-semibold block mb-2">Break Time (Minutes)</label>
          <input
            type="number"
            name="breakMinutes"
            value={bill.breakMinutes ?? ""}
            onChange={handleChange}
            min="0"
            placeholder="0"
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div className="md:col-span-2 bg-yellow-100 rounded-xl p-6 flex items-center justify-center text-2xl font-bold">
          Total Working Hours: {totalHours.toFixed(2)} Hours
        </div>
      </div>
    </div>
  );
}

export default TimeDetails;