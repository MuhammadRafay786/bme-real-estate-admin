
export type RequestType = "RENT" | "PURCHASE" | "SALE";
export type Status = "ACTIVE" | "COMPLETED" | "SOLD" | "RENTED" | "ARCHIVED";

export interface CustomerRequest {
  id: number;
  name: string;
  mobile: string;
  type: RequestType;
  rooms: number;
  details?: string;
  advancePaid: number;
  receiptPdf?: string;
  agreementPdf?: string;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

export interface Property {
  id: number;
  type: RequestType;
  rooms: number;
  rate: number;
  details?: string;
  location?: string;
  isAvailable: boolean;
  createdAt: Date;
  ownerName?: string;
  ownerContact?: string;
}

export interface FinanceRecord {
  id: number;
  date: Date;
  amount: number;
  type: "INCOME" | "EXPENSE";
  description: string;
  category: "ADVANCE" | "COMMISSION" | "MARKETING" | "OTHER";
}

export interface DailyExpense {
  id: number;
  date: Date;
  amount: number;
  description: string;
  category: "OFFICE" | "MARKETING" | "TRANSPORT" | "OTHER";
}
