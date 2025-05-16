
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import ReceiptTemplate from "@/components/ReceiptTemplate";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Printer, Edit, FileText } from "lucide-react";
import { toast } from "sonner";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CustomerRequest } from "@/models/types";

const Receipt = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isNewReceiptMode, setIsNewReceiptMode] = useState(!id);
  const [customerRequests, setCustomerRequests] = useState<CustomerRequest[]>([]);
  const [request, setRequest] = useState<CustomerRequest | null>(null);
  const [editForm, setEditForm] = useState({
    totalAmount: 0,
    address: "",
    area: "",
    details: "",
    userName: "Bismillah BME Real Estate",
    userNumber: "+92-300-0000000"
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
        
        // Find the current request if id exists
        if (id) {
          const currentRequest = formattedRequests.find((req: CustomerRequest) => req.id.toString() === id);
          if (currentRequest) {
            setRequest(currentRequest);
            setEditForm({
              totalAmount: currentRequest.budget * 2, // Default to double the budget
              address: "",
              area: "",
              details: "",
              userName: "Bismillah BME Real Estate",
              userNumber: "+92-300-0000000"
            });
          } else {
            toast.error("Receipt not found");
            navigate("/receipts");
          }
        } else {
          // New receipt mode
          setIsNewReceiptMode(true);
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
  const receiptNumber = request ? `BME-${new Date().getFullYear()}-${request.id.toString().padStart(4, '0')}` : "BME-NEW";
  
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
  
  const handleCreateCustomReceipt = () => {
    // Set up a custom receipt without using an existing request
    setRequest({
      id: Math.floor(Math.random() * 10000),
      name: editForm.userName || "New Client",
      mobile: editForm.userNumber || "",
      type: "RENT",
      rooms: 2,
      details: editForm.details || "",
      budget: editForm.totalAmount / 2, // Set budget to half of total as an advance
      familyMembers: 1,
      preferredLocation: "",
      status: "ACTIVE",
      createdAt: new Date(),
      updatedAt: new Date()
    });
    setIsNewReceiptMode(false);
  };
  
  // Show new receipt form if in new receipt mode
  if (isNewReceiptMode) {
    return (
      <DashboardLayout title="Create New Receipt">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-6 p-6">
            <h2 className="text-2xl font-bold mb-4">Create New Receipt</h2>
            
            <div className="grid gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="clientName">Client Name</Label>
                  <Input 
                    id="clientName" 
                    value={editForm.userName}
                    onChange={(e) => setEditForm({...editForm, userName: e.target.value})}
                    placeholder="Enter client name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="clientNumber">Client Mobile</Label>
                  <Input 
                    id="clientNumber" 
                    value={editForm.userNumber}
                    onChange={(e) => setEditForm({...editForm, userNumber: e.target.value})}
                    placeholder="Enter client mobile"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="totalAmount">Total Amount</Label>
                  <Input 
                    id="totalAmount" 
                    type="number"
                    value={editForm.totalAmount}
                    onChange={(e) => setEditForm({...editForm, totalAmount: parseFloat(e.target.value)})}
                    placeholder="Enter total amount"
                  />
                </div>
                
                <div>
                  <Label htmlFor="address">Property Address</Label>
                  <Input 
                    id="address" 
                    value={editForm.address}
                    onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                    placeholder="Enter property address"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="area">Area</Label>
                  <Input 
                    id="area" 
                    value={editForm.area}
                    onChange={(e) => setEditForm({...editForm, area: e.target.value})}
                    placeholder="Enter property area"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="details">Additional Details</Label>
                <Textarea 
                  id="details" 
                  value={editForm.details}
                  onChange={(e) => setEditForm({...editForm, details: e.target.value})}
                  placeholder="Enter any additional details for the receipt"
                  rows={3}
                />
              </div>
              
              <div className="flex justify-end mt-4 gap-2">
                <Button variant="outline" onClick={() => navigate("/receipts")}>Cancel</Button>
                <Button onClick={handleCreateCustomReceipt}>Generate Receipt</Button>
              </div>
            </div>
          </Card>
        </div>
      </DashboardLayout>
    );
  }
  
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
              <p className="text-gray-500">Customer: {request.name}</p>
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
              <Button variant="outline" onClick={() => setIsNewReceiptMode(true)}>
                <FileText className="mr-2 h-4 w-4" /> New Receipt
              </Button>
            </div>
          </div>
        </Card>
        
        <div className="bg-white shadow-lg p-6" id="receipt-template">
          <ReceiptTemplate 
            request={request} 
            receiptNumber={receiptNumber} 
            additionalData={{
              totalAmount: editForm.totalAmount,
              address: editForm.address,
              area: editForm.area,
              details: editForm.details,
              userName: editForm.userName,
              userNumber: editForm.userNumber
            }}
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
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="details" className="text-right">
                Details
              </Label>
              <Textarea
                id="details"
                value={editForm.details}
                onChange={(e) => setEditForm({...editForm, details: e.target.value})}
                className="col-span-3"
                placeholder="Enter additional details"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="userName" className="text-right">
                Your Name
              </Label>
              <Input
                id="userName"
                value={editForm.userName}
                onChange={(e) => setEditForm({...editForm, userName: e.target.value})}
                className="col-span-3"
                placeholder="Enter your name for receipt footer"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="userNumber" className="text-right">
                Your Number
              </Label>
              <Input
                id="userNumber"
                value={editForm.userNumber}
                onChange={(e) => setEditForm({...editForm, userNumber: e.target.value})}
                className="col-span-3"
                placeholder="Enter your contact number for receipt footer"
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
