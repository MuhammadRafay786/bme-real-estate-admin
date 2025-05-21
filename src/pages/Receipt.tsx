import React, { useState, useEffect, useRef } from "react";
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
import ReceiptTemplate from "@/components/ReceiptTemplate";

const Receipt = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customerRequests, setCustomerRequests] = useState<CustomerRequest[]>([]);
  const [request, setRequest] = useState<CustomerRequest | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);
  
  // Create form for editable receipt
  const form = useForm({
    defaultValues: {
      clientName: "",
      clientContact: "",
      fatherName: "",
      nicNumber: "",
      address: "",
      area: "",
      plotNo: "",
      totalAmount: 0,
      receivedAmount: 0,
      balance: 0,
      monthlyInstallment: 0,
      details: "",
      familyMembers: 1,
      isRental: true,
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
            form.setValue("isRental", currentRequest.type === "RENT");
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
    // Here we would save the receipt data to localStorage
    const receipts = JSON.parse(localStorage.getItem('receipts') || '[]');
    
    const newReceipt = {
      id: Math.random().toString(36).substr(2, 9),
      receiptNumber: receiptNumber,
      date: new Date(),
      clientName: form.getValues("clientName"),
      clientContact: form.getValues("clientContact"),
      fatherName: form.getValues("fatherName"),
      nicNumber: form.getValues("nicNumber"),
      address: form.getValues("address"),
      area: form.getValues("area"),
      plotNo: form.getValues("plotNo"),
      totalAmount: form.getValues("totalAmount"),
      receivedAmount: form.getValues("receivedAmount"),
      balance: form.getValues("balance"),
      details: form.getValues("details"),
      isRental: form.getValues("isRental"),
    };
    
    receipts.push(newReceipt);
    localStorage.setItem('receipts', JSON.stringify(receipts));
    
    toast.success("Receipt saved successfully!");
  };
  
  // Improved PDF generation function
  const handleDownload = async () => {
    if (!receiptRef.current) {
      toast.error("Receipt template not found");
      return;
    }
    
    try {
      setIsGeneratingPdf(true);
      toast.info("Generating PDF, please wait...");
      
      // Create a fixed-size container for better PDF output
      const pdfWidth = 210; // A4 width in mm
      const pdfHeight = 297; // A4 height in mm
      
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.width = `${pdfWidth}mm`;
      tempDiv.style.height = `${pdfHeight}mm`;
      tempDiv.style.overflow = 'hidden';
      tempDiv.style.backgroundColor = 'white';
      
      // Clone the receipt content
      const receiptContent = receiptRef.current.cloneNode(true) as HTMLElement;
      
      // Force all content to fit within A4 size
      receiptContent.style.transform = 'scale(0.95)';
      receiptContent.style.transformOrigin = 'top center';
      receiptContent.style.width = '100%';
      receiptContent.style.height = '100%';
      receiptContent.style.overflow = 'hidden';
      
      tempDiv.appendChild(receiptContent);
      document.body.appendChild(tempDiv);
      
      // Generate canvas with higher quality and proper sizing
      const canvas = await html2canvas(tempDiv, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        windowWidth: tempDiv.scrollWidth,
        windowHeight: tempDiv.scrollHeight,
      });
      
      // Remove the temporary div
      document.body.removeChild(tempDiv);
      
      // Create PDF with proper dimensions
      const pdf = new jsPDF({
        orientation: 'portrait', 
        unit: 'mm',
        format: 'a4'
      });
      
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      // Add the image to the PDF (no pagination needed)
      pdf.addImage(
        canvas.toDataURL('image/jpeg', 1.0), 
        'JPEG', 
        0, 
        0, 
        imgWidth, 
        pdfHeight
      );
      
      // Save the PDF
      pdf.save(`receipt_${receiptNumber}.pdf`);
      
      setIsGeneratingPdf(false);
      toast.success("Receipt downloaded successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      setIsGeneratingPdf(false);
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
              <Button variant="outline" onClick={handlePrint} disabled={isGeneratingPdf}>
                <Printer className="mr-2 h-4 w-4" /> Print
              </Button>
              <Button onClick={handleDownload} disabled={isGeneratingPdf}>
                <Download className="mr-2 h-4 w-4" /> 
                {isGeneratingPdf ? "Generating..." : "Download PDF"}
              </Button>
              <Button onClick={handleSave} className="bg-bme-green text-white" disabled={isGeneratingPdf}>
                <Save className="mr-2 h-4 w-4" /> Save Receipt
              </Button>
            </div>
          </div>
        </Card>
        
        <div className="bg-white shadow-lg p-6" id="receipt-template" ref={receiptRef}>
          {request ? (
            <ReceiptTemplate 
              request={request} 
              receiptNumber={receiptNumber}
              additionalData={{
                totalAmount: form.getValues("totalAmount"),
                address: form.getValues("address"),
                area: form.getValues("area"),
                details: form.getValues("details"),
                userName: "MUHAMMAD ADNAN",
                userNumber: "03002729083|03343543510",
                fatherName: form.getValues("fatherName"),
                nicNumber: form.getValues("nicNumber"),
                plotNo: form.getValues("plotNo"),
                isRental: form.getValues("isRental"),
              }}
            />
          ) : (
            // Form for editing receipt
            <Form {...form}>
              <form className="space-y-4">
                {/* Receipt Header */}
                <div className="flex justify-between items-center border-b pb-4 relative">
                  <div className="flex items-center gap-3">
                    <img 
                      src="/lovable-uploads/e606caf1-b057-4dda-86de-c1c3eb63b486.png" 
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="clientName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Client's Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter client name"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="fatherName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Father's Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter father's name"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="clientContact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter client contact"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="nicNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>NIC Number</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter NIC number"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter address"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="area"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Area</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter area"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <div>
                    <Label>Type</Label>
                    <div className="flex items-center mt-2 gap-4">
                      <div className="flex items-center">
                        <input 
                          type="checkbox" 
                          id="rental"
                          checked={form.getValues("isRental")}
                          onChange={(e) => {
                            form.setValue("isRental", e.target.checked);
                            if (e.target.checked) form.setValue("isCommercial", false);
                          }}
                        />
                        <span className="ml-2">RENT</span>
                      </div>
                      
                      <div className="flex items-center">
                        <input 
                          type="checkbox" 
                          id="purchase"
                          checked={!form.getValues("isRental")}
                          onChange={(e) => {
                            form.setValue("isRental", !e.target.checked);
                          }}
                        />
                        <span className="ml-2">PURCHASE</span>
                      </div>
                    </div>
                  </div>
                  <FormField
                    control={form.control}
                    name="plotNo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Plot No.</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter plot number"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="totalAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Total Amount</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="details"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Details</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter details"
                          className="min-h-12"
                          rows={2}
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="receivedAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Received Amount</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="0"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="balance"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Balance</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0"
                              readOnly
                              {...field}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="monthlyInstallment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monthly Installment</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0"
                              {...field}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                
                <FormField
                  control={form.control}
                  name="familyMembers"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Family Members</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="1"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {/* Note */}
                <div className="mt-6 border-t pt-4">
                  <p className="text-sm italic">
                    NOTE: I have bought this built up/plot from BME Real Estate & Marketing through the concerned agency. I have thoroughly checked all records and terms & conditions and I am fully satisfied with them. In case of any objection, I shall not approach any court or governmental authority. I am fully responsible for any legal proceedings.
                  </p>
                </div>
                
                {/* Signatures */}
                <div className="mt-6 grid grid-cols-3 gap-4">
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
              </form>
            </Form>
          )}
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
