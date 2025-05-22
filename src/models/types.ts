
// src/models/types.ts
export type RequestType = "RENT" | "PURCHASE" | "SALE";
export type Status = "ACTIVE" | "COMPLETED" | "RENTED" | "SOLD" | "ARCHIVED";

export interface CustomerRequest {
  id: number;
  name: string;
  mobile: string;
  email?: string;
  type: RequestType;
  rooms: number;
  bedrooms?: number;
  details?: string;
  budget?: number;
  familyMembers?: number; 
  location?: string;
  area?: string;
  preferredLocation?: string;
  purpose?: string;
  source?: string;
  notes?: string;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}

export interface Property {
  id: number;
  type: RequestType;
  rooms: number;
  rate: number;
  details: string;
  location: string;
  isAvailable: boolean;
  createdAt: Date;
  ownerName?: string;
  ownerContact?: string;
}

// Updated types for Finance page
export interface FinanceRecord {
  id: number;
  date: Date;
  amount: number;
  type: "INCOME" | "EXPENSE";
  description: string;
  category: string;
  paymentMethod?: string; // Make optional to match current implementation
  createdAt: Date;
}

export interface DailyExpense {
  id: number;
  date: Date;
  amount: number;
  description: string;
  category: string;
}
