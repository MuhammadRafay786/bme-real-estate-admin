
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import ReceiptTemplate from "@/components/ReceiptTemplate";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Printer } from "lucide-react";
import { CustomerRequest } from "@/models/types";
import { toast } from "sonner";

// Sample data for demonstration
const sampleRequests: { [key: string]: CustomerRequest } = {
  "1": {
    id: 1,
    name: "Muhammad Ali",
    mobile: "+92-300-1234567",
    type: "RENT",
    rooms: 2,
    details: "Looking for a 2-room apartment in Sector 10",
    advancePaid: 10000,
    status: "ACTIVE",
    createdAt: new Date("2024-05-10"),
    updatedAt: new Date("2024-05-10")
  },
  "2": {
    id: 2,
    name: "Fatima Khan",
    mobile: "+92-333-7654321",
    type: "PURCHASE",
    rooms: 3,
    details: "Interested in buying a 3-room house in Hawkes Bay Town",
    advancePaid: 50000,
    status: "ACTIVE",
    createdAt: new Date("2024-05-12"),
    updatedAt: new Date("2024-05-12")
  }
};

const Receipt = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // In a real app, we would fetch this from an API
  const request = id ? sampleRequests[id] || sampleRequests["1"] : sampleRequests["1"];
  
  // Generate a receipt number
  const receiptNumber = `BME-${new Date().getFullYear()}-${request.id.toString().padStart(4, '0')}`;
  
  const handlePrint = () => {
    window.print();
  };
  
  const handleDownload = () => {
    // In a real app, this would generate a PDF
    // For this demo, we'll just show a toast
    toast.success("Receipt downloaded successfully!");
  };
  
  return (
    <DashboardLayout title="Receipt">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-6 p-4 no-print">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold">Receipt: {receiptNumber}</h2>
              <p className="text-gray-500">Customer: {request.name}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" /> Print
              </Button>
              <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" /> Download PDF
              </Button>
            </div>
          </div>
        </Card>
        
        <div className="bg-white shadow-lg p-6">
          <ReceiptTemplate request={request} receiptNumber={receiptNumber} />
        </div>
        
        <div className="mt-6 text-center no-print">
          <Button variant="outline" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Receipt;
