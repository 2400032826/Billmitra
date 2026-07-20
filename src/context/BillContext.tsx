import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Bill } from "../types/Bill";

interface BillContextType {
  bill: Bill;
  setBill: React.Dispatch<React.SetStateAction<Bill>>;
}

const defaultBill: Bill = {
  companyName: "",
  ownerName: "",
  companyPhone: "",
  companyAddress: "",

  clientName: "",
  clientPhone: "",
  siteAddress: "",
  village: "",
  district: "",
  state: "",

  vehicleType: "JCB",
  vehicleNumber: "",
  operatorName: "",
  operatorPhone: "",

  workDate: "",
  startTime: "",
  breakMinutes: 0,
  endTime: "",

  // Cleaned financial fields
  hourlyRate: 0,
  advancePaid: 0,
  totalHours: 0,
  totalAmount: 0,

  invoiceNumber: "",
  createdAt: "",
};

const BillContext = createContext<BillContextType | undefined>(undefined);

export function BillProvider({ children }: { children: ReactNode }) {
  const [bill, setBill] = useState<Bill>(defaultBill);

  return (
    <BillContext.Provider value={{ bill, setBill }}>
      {children}
    </BillContext.Provider>
  );
}

export function useBill() {
  const context = useContext(BillContext);

  if (!context) {
    throw new Error("useBill must be used inside BillProvider");
  }

  return context;
}