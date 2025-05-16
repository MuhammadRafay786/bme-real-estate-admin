
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import ReceiptTemplate from "@/components/ReceiptTemplate";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Printer, Edit } from "lucide-react";
import { toast } from "sonner";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CustomerRequest } from "@/models/types";

const Receipt = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [customerRequests, setCustomerRequests] = useState<CustomerRequest[]>([]);
  const [request, setRequest] = useState<CustomerRequest | null>(null);
  const [editForm, setEditForm] = useState({
    totalAmount: 0,
    address: "",
    area: ""
  });
  
  // Load requests from localStorage
  useEffect(() => {
    const storedRequests = localStorage.getItem('customerRequests');
    if (storedRequests) {
      try {
        const parsedRequests = JSON.parse(storedRequests);
        // Convert string dates back to Date objects
        const formattedRequests = parsedRequests.map((req: any) => ({
          ...req,
          createdAt: new Date(req.createdAt),
          updatedAt: new Date(req.updatedAt)
        }));
        setCustomerRequests(formattedRequests);
        
        // Find the current request
        const currentRequest = formattedRequests.find((req: CustomerRequest) => req.id.toString() === id);
        if (currentRequest) {
          setRequest(currentRequest);
          setEditForm({
            totalAmount: 0, // Initialize with default values
            address: "",
            area: ""
          });
        } else {
          toast.error("Receipt not found");
          navigate("/receipts");
        }
      } catch (error) {
        console.error("Error parsing stored requests:", error);
        navigate("/receipts");
      }
    } else {
      navigate("/receipts");
    }
  }, [id, navigate]);
  
  // Generate a receipt number
  const receiptNumber = request ? `BME-${new Date().getFullYear()}-${request.id.toString().padStart(4, '0')}` : "";
  
  const handlePrint = () => {
    window.print();
  };
  
  const handleDownload = async () => {
    if (!request) return;
    
    const receiptElement = document.getElementById('receipt-template');
    if (!receiptElement) {
      toast.error("Receipt template not found");
      return;
    }
    
    try {
      toast.info("Generating PDF, please wait...");
      
      const canvas = await html2canvas(receiptElement, {
        scale: 2,
        logging: false,
        useCORS: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      
      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgWidth = 210; // A4 width in mm
      const imgHeight = canvas.height * imgWidth / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`receipt_${receiptNumber}.pdf`);
      
      toast.success("Receipt downloaded successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF. Please try again.");
    }
  };

  const handleSaveEdit = () => {
    setIsEditDialogOpen(false);
    toast.success("Receipt details updated");
  };
  
  if (!request) {
    return <div>Loading receipt...</div>;
  }
  
  return (
    <DashboardLayout title="Receipt">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-6 p-4 no-print">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold">Receipt: {receiptNumber}</h2>
              <p className="text-gray-500">Customer: {request?.name}</p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex items-center gap-1"
                onClick={() => setIsEditDialogOpen(true)}
              >
                <Edit className="h-4 w-4" /> Edit Receipt
              </Button>
              <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" /> Print
              </Button>
              <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" /> Download PDF
              </Button>
            </div>
          </div>
        </Card>
        
        <div className="bg-white shadow-lg p-6" id="receipt-template">
          <ReceiptTemplate 
            request={request} 
            receiptNumber={receiptNumber} 
            additionalData={editForm}
          />
        </div>
        
        <div className="mt-6 text-center no-print">
          <Button variant="outline" onClick={() => navigate("/receipts")}>
            Back to Receipts
          </Button>
        </div>
      </div>

      {/* Edit Receipt Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Receipt Details</DialogTitle>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="totalAmount" className="text-right">
                Total Amount
              </Label>
              <Input
                id="totalAmount"
                type="number"
                value={editForm.totalAmount}
                onChange={(e) => setEditForm({...editForm, totalAmount: parseFloat(e.target.value)})}
                className="col-span-3"
                placeholder="Enter total amount"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="address" className="text-right">
                Address
              </Label>
              <Input
                id="address"
                value={editForm.address}
                onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                className="col-span-3"
                placeholder="Enter customer address"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="area" className="text-right">
                Area
              </Label>
              <Input
                id="area"
                value={editForm.area}
                onChange={(e) => setEditForm({...editForm, area: e.target.value})}
                className="col-span-3"
                placeholder="Enter property area"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveEdit}>Update Receipt</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Receipt;
