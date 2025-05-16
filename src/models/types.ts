
// src/models/types.ts
export type RequestType = "RENT" | "PURCHASE" | "SALE";
export type Status = "ACTIVE" | "COMPLETED" | "RENTED" | "SOLD" | "ARCHIVED";

export interface CustomerRequest {
  id: number;
  name: string;
  mobile: string;
  type: RequestType;
  rooms: number;
  details?: string;
  budget?: number;
  familyMembers?: number; 
  preferredLocation?: string;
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
}
