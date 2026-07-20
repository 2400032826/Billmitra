export interface Bill {
  companyName: string;
  ownerName: string;
  companyPhone: string;
  companyAddress: string;

  clientName: string;
  clientPhone: string;
  siteAddress: string;
  village: string;
  district: string;
  state: string;

  vehicleType: string;
  vehicleNumber: string;
  operatorName: string;
  operatorPhone: string;

  workDate: string;
  startTime: string;
  breakMinutes: number;
  endTime: string;

  // Cleaned financial fields
  hourlyRate: number;
  advancePaid: number;
  totalHours: number;
  totalAmount: number;

  invoiceNumber: string;
  createdAt: string;
}