
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Printer, Save } from "lucide-react";
import { toast } from "sonner";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CustomerRequest } from "@/models/types";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";

const Receipt = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isNewReceiptMode, setIsNewReceiptMode] = useState(!id);
  const [customerRequests, setCustomerRequests] = useState<CustomerRequest[]>([]);
  const [request, setRequest] = useState<CustomerRequest | null>(null);
  
  // Create form for editable receipt
  const form = useForm({
    defaultValues: {
      clientName: "",
      clientContact: "",
      address: "",
      area: "",
      totalAmount: 0,
      receivedAmount: 0,
      balance: 0,
      monthlyInstallment: 0,
      details: "",
      familyMembers: 1,
      isResidential: true,
      isCommercial: false,
    }
  });
  
  const watchTotalAmount = form.watch("totalAmount");
  const watchReceivedAmount = form.watch("receivedAmount");
  
  // Calculate balance whenever total or received amount changes
  useEffect(() => {
    const balance = watchTotalAmount - watchReceivedAmount;
    form.setValue("balance", balance >= 0 ? balance : 0);
  }, [watchTotalAmount, watchReceivedAmount, form]);

  // Custom receipt number generation
  const getReceiptNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const randomId = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `BME-${year}-${randomId}`;
  };
  
  // Generate a receipt number
  const [receiptNumber, setReceiptNumber] = useState(getReceiptNumber());
  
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
            // Populate form with request data
            form.setValue("clientName", currentRequest.name);
            form.setValue("clientContact", currentRequest.mobile);
            form.setValue("totalAmount", currentRequest.budget * 2);
            form.setValue("receivedAmount", currentRequest.budget);
            form.setValue("familyMembers", currentRequest.familyMembers);
            form.setValue("details", currentRequest.details || "");
            form.setValue("isResidential", currentRequest.type === "RENT");
            form.setValue("isCommercial", currentRequest.type === "PURCHASE");
          } else {
            toast.error("Receipt not found");
            navigate("/receipts");
          }
        }
      } catch (error) {
        console.error("Error parsing stored requests:", error);
      }
    }
  }, [id, navigate, form]);

  const handlePrint = () => {
    window.print();
  };
  
  const handleSave = () => {
    toast.success("Receipt saved successfully!");
  };
  
  const handleDownload = async () => {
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

  return (
    <DashboardLayout title="Receipt">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-6 p-4 no-print">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold">Receipt: {receiptNumber}</h2>
              <p className="text-gray-500">Customer: {form.getValues("clientName") || "New Receipt"}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" /> Print
              </Button>
              <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" /> Download PDF
              </Button>
              <Button onClick={handleSave} className="bg-bme-green text-white">
                <Save className="mr-2 h-4 w-4" /> Save Receipt
              </Button>
            </div>
          </div>
        </Card>
        
        <div className="bg-white shadow-lg p-6" id="receipt-template">
          {/* Receipt Header */}
          <div className="flex justify-between items-center border-b pb-4 relative">
            <div className="flex items-center gap-3">
              <img 
                src="/lovable-uploads/ea2fd858-2651-48db-aa67-ed6b31129c04.png" 
                alt="BME Logo" 
                className="h-16"
              />
              <div>
                <h2 className="text-xl font-bold text-bme-green">BISMILLAH BME REAL ESTATE & MARKETING</h2>
                <p className="text-sm text-gray-500">We deal in all kind of properties & developments</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-bme-green text-white px-4 py-1 rounded">
                <h2 className="font-bold">RECEIPT</h2>
              </div>
            </div>
          </div>

          {/* Receipt Information */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <p><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <p><span className="font-medium">Receipt No:</span> {receiptNumber}</p>
            </div>
          </div>

          {/* Form Fields */}
          <Form {...form}>
            <form className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Client's Name</Label>
                  <Input
                    {...form.register("clientName")}
                    placeholder="Enter client name"
                    className="border p-2 rounded"
                  />
                </div>
                <div>
                  <Label>Contact</Label>
                  <Input
                    {...form.register("clientContact")}
                    placeholder="Enter client contact"
                    className="border p-2 rounded"
                  />
                </div>
              </div>
              
              <div>
                <Label>Address</Label>
                <Input
                  {...form.register("address")}
                  placeholder="Enter address"
                  className="border p-2 rounded"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Area</Label>
                  <Input
                    {...form.register("area")}
                    placeholder="Enter area"
                    className="border p-2 rounded"
                  />
                </div>
                <div>
                  <div className="flex items-center mt-6 gap-4">
                    <div className="flex items-center">
                      <input 
                        type="checkbox" 
                        id="residential"
                        checked={form.getValues("isResidential")}
                        onChange={(e) => form.setValue("isResidential", e.target.checked)}
                      />
                      <span className="ml-2">Residential</span>
                    </div>
                    
                    <div className="flex items-center">
                      <input 
                        type="checkbox" 
                        id="commercial"
                        checked={form.getValues("isCommercial")}
                        onChange={(e) => form.setValue("isCommercial", e.target.checked)}
                      />
                      <span className="ml-2">Commercial</span>
                    </div>
                  </div>
                </div>
                <div>
                  <Label>Total Amount</Label>
                  <Input
                    type="number"
                    {...form.register("totalAmount", { valueAsNumber: true })}
                    placeholder="0"
                    className="border p-2 rounded"
                  />
                </div>
              </div>
              
              <div>
                <Label>Details</Label>
                <Textarea
                  {...form.register("details")}
                  placeholder="Enter details"
                  className="border p-2 rounded min-h-12"
                  rows={2}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Received Amount</Label>
                  <Input
                    type="number"
                    {...form.register("receivedAmount", { valueAsNumber: true })}
                    placeholder="0"
                    className="border p-2 rounded"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Balance</Label>
                    <Input
                      type="number"
                      {...form.register("balance", { valueAsNumber: true })}
                      placeholder="0"
                      className="border p-2 rounded"
                      readOnly
                    />
                  </div>
                  <div>
                    <Label>Monthly Installment</Label>
                    <Input
                      type="number"
                      {...form.register("monthlyInstallment", { valueAsNumber: true })}
                      placeholder="0"
                      className="border p-2 rounded"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Family Members</Label>
                  <Input
                    type="number"
                    {...form.register("familyMembers", { valueAsNumber: true })}
                    placeholder="1"
                    className="border p-2 rounded"
                  />
                </div>
              </div>
            </form>
          </Form>
          
          {/* Signatures */}
          <div className="mt-16 grid grid-cols-3 gap-4">
            <div className="border-t pt-2 text-center">
              <p className="text-sm font-medium">Client's Signature & Thumb Impression</p>
            </div>
            <div className="border-t pt-2 text-center">
              <p className="text-sm font-medium">Witness Signature</p>
            </div>
            <div className="border-t pt-2 text-center">
              <p className="text-sm font-medium">Signature Agent</p>
            </div>
          </div>
          
          {/* Fixed Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">BISMILLAH BME REAL ESTATE & MARKETING</p>
            <p className="text-xs text-gray-500">
              STREET # 20, ALLAHBAKSH GOTH, AHSANABAD, SECTOR 10, KARACHI
            </p>
            <div className="flex justify-center gap-4 mt-1">
              <p className="text-xs">Site office: RAMZAN LATARI GOTH</p>
              <p className="text-xs">Scheme 42 Hawkes Bay Town Karachi West</p>
            </div>
            <div className="mt-2 pt-2 border-t">
              <p className="text-xs font-medium">MUHAMMAD ADNAN | 03002729083 | 03343543510</p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-center no-print">
          <Button variant="outline" onClick={() => navigate("/receipts")}>
            Back to Receipts
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Receipt;
