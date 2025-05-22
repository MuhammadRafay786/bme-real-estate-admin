
export type Status = "ACTIVE" | "COMPLETED" | "RENTED" | "ARCHIVED" | "SOLD" | "PENDING";
export type RequestType = "RENT" | "PURCHASE" | "SALE";
export type Source = "WALK_IN" | "REFERRAL" | "WEBSITE" | "OFFICE" | "PHONE";
export type Purpose = "LIVING" | "COMMERCIAL" | "INVESTMENT";

export interface CustomerRequest {
  id: number;
  name: string;
  mobile: string;
  email?: string;
  type: RequestType;
  bedrooms?: number;
  rooms?: number;
  budget: number;
  location?: string;
  area?: string;
  details?: string;
  source: Source;
  status: Status;
  familyMembers?: number;
  preferredLocation?: string;
  purpose?: Purpose;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReceiptAdditionalData {
  totalAmount: number;
  receivedAmount?: number;
  balance?: number;
  address: string;
  area: string;
  details: string;
  userName: string;
  userNumber: string;
  fatherName?: string;
  nicNumber?: string;
  plotNo?: string;
  isRental?: boolean;
  monthlyInstallment?: number;
}
