
import React, { useState } from "react";
import { CustomerRequest } from "@/models/types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ReceiptTemplateProps {
  request: CustomerRequest;
  receiptNumber: string;
  additionalData?: {
    totalAmount: number;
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
  };
  editable?: boolean;
  onFieldChange?: (field: string, value: any) => void;
}

const ReceiptTemplate: React.FC<ReceiptTemplateProps> = ({
  request,
  receiptNumber,
  additionalData = { 
    totalAmount: 0, 
    address: "", 
    area: "", 
    details: "", 
    userName: "MUHAMMAD ADNAN", 
    userNumber: "03002729083|03343543510",
    fatherName: "",
    nicNumber: "",
    plotNo: "",
    isRental: true,
    monthlyInstallment: 0
  },
  editable = false,
  onFieldChange = () => {}
}) => {
  const totalAmount = additionalData.totalAmount > 0 ? additionalData.totalAmount : request.budget * 2;
  const balanceAmount = totalAmount - (request.budget || 0);

  // Helper function for editable fields
  const EditableField = ({ 
    value, 
    onChange, 
    field, 
    type = "text",
    className = "",
    multiline = false,
    readOnly = false
  }) => {
    // If it's readOnly or not editable, we'll just display the value
    if (!editable || readOnly) {
      return (
        <p className={`border p-2 rounded text-sm ${className}`} title={value}>
          {type === "number" && !isNaN(Number(value)) ? Number(value).toLocaleString() : value}
        </p>
      );
    }

    if (multiline) {
      return (
        <Textarea
          value={value}
          onChange={(e) => onChange(field, e.target.value)}
          className={`border p-2 rounded text-sm min-h-[40px] ${className}`}
          placeholder={`Enter ${field}`}
        />
      );
    }

    return (
      <Input
        type={type}
        value={type === "number" ? value : value}
        onChange={(e) => onChange(field, type === "number" ? Number(e.target.value) : e.target.value)}
        className={`p-2 rounded text-sm border-gray-300 h-8 ${className}`}
        placeholder={`Enter ${field}`}
      />
    );
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow rounded relative">
      {/* Enhanced Watermark Background Pattern Using the Pattern Image - Made Stronger */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `url('/lovable-uploads/31cfa9e9-911e-424a-ad30-21a82e0cf5b3.png')`, 
          backgroundRepeat: 'repeat', 
          backgroundSize: '120px', 
          opacity: 0.1  // Increased opacity
        }}></div>
      </div>
      
      {/* Diagonal watermarks with stronger contrast */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0" style={{
          background: `repeating-linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.03),
            rgba(0, 0, 0, 0.03) 10px,
            rgba(0, 0, 0, 0.05) 10px,
            rgba(0, 0, 0, 0.05) 20px
          )`
        }}></div>
      </div>
      
      {/* Multiple Logo watermarks scattered throughout - Increased visibility */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 45 - 22.5}deg)`,
              zIndex: 1
            }}
          >
            <img 
              src="/lovable-uploads/e606caf1-b057-4dda-86de-c1c3eb63b486.png" 
              alt="BME Logo" 
              className="h-16 opacity-[0.08]"  // Increased opacity
            />
          </div>
        ))}
      </div>
      
      {/* Extra central watermark - Made more visible */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <img 
          src="/lovable-uploads/e606caf1-b057-4dda-86de-c1c3eb63b486.png" 
          alt="BME Logo" 
          className="h-72 opacity-[0.1] rotate-12"  // Increased size and opacity
        />
      </div>
      
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4 relative z-10">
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

      {/* Receipt info */}
      <div className="flex justify-between mt-4 z-10 relative">
        <div>
          <p><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
        </div>
        <div>
          <p><span className="font-medium">Receipt No:</span> {receiptNumber}</p>
        </div>
      </div>

      {/* Client info - Now with editable fields */}
      <div className="mt-4 space-y-2 z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-600">Client's Name</label>
            <EditableField 
              value={request.name} 
              onChange={(field, value) => onFieldChange("name", value)} 
              field="client name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Father's Name</label>
            <EditableField 
              value={additionalData.fatherName || ""} 
              onChange={(field, value) => onFieldChange("fatherName", value)} 
              field="father's name"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-600">Contact</label>
            <EditableField 
              value={request.mobile} 
              onChange={(field, value) => onFieldChange("mobile", value)} 
              field="contact"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">NIC Number</label>
            <EditableField 
              value={additionalData.nicNumber || ""} 
              onChange={(field, value) => onFieldChange("nicNumber", value)} 
              field="NIC number"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600">Address</label>
          <EditableField 
            value={additionalData.address || ""} 
            onChange={(field, value) => onFieldChange("address", value)} 
            field="address"
            multiline={true}
            className="h-10 overflow-y-auto"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-600">Area</label>
            <EditableField 
              value={additionalData.area || ""} 
              onChange={(field, value) => onFieldChange("area", value)} 
              field="area"
            />
          </div>
          <div>
            <div className="flex items-center mt-6">
              {editable ? (
                <>
                  <input 
                    type="checkbox" 
                    id="rental"
                    checked={additionalData.isRental}
                    onChange={(e) => onFieldChange("isRental", e.target.checked)}
                  />
                  <span className="ml-2 text-sm">RENT</span>
                  
                  <input 
                    type="checkbox" 
                    className="ml-4" 
                    id="purchase"
                    checked={!additionalData.isRental}
                    onChange={(e) => onFieldChange("isRental", !e.target.checked)}
                  />
                  <span className="ml-2 text-sm">PURCHASE</span>
                </>
              ) : (
                <>
                  <input type="checkbox" checked={additionalData.isRental} readOnly />
                  <span className="ml-2 text-sm">RENT</span>
                  
                  <input type="checkbox" className="ml-4" checked={!additionalData.isRental} readOnly />
                  <span className="ml-2 text-sm">PURCHASE</span>
                </>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Plot No.</label>
            <EditableField 
              value={additionalData.plotNo || ""} 
              onChange={(field, value) => onFieldChange("plotNo", value)} 
              field="plot number"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-600">Total Amount</label>
            <EditableField 
              value={totalAmount} 
              onChange={(field, value) => onFieldChange("totalAmount", value)} 
              field="total amount"
              type="number"
              className="font-medium"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600">Details</label>
          <EditableField 
            value={additionalData.details || ""} 
            onChange={(field, value) => onFieldChange("details", value)} 
            field="details"
            multiline={true}
            className="h-10 overflow-y-auto"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-600">Received Amount</label>
            <EditableField 
              value={request.budget || 0} 
              onChange={(field, value) => onFieldChange("budget", value)} 
              field="received amount"
              type="number"
              className="font-bold"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-600">Balance</label>
              <EditableField 
                value={balanceAmount} 
                field="balance"
                type="number"
                readOnly={true}
                onChange={onFieldChange} // Fixed: Add onChange prop
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">{request.type === "RENT" ? "Monthly" : "Fixed"} Installment</label>
              <EditableField 
                value={additionalData.monthlyInstallment || 0} 
                onChange={(field, value) => onFieldChange("monthlyInstallment", value)} 
                field="installment"
                type="number"
              />
            </div>
          </div>
        </div>
        
        {request.familyMembers > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-600">Family Members</label>
              <EditableField 
                value={request.familyMembers} 
                onChange={(field, value) => onFieldChange("familyMembers", value)} 
                field="family members"
                type="number"
              />
            </div>
          </div>
        )}
      </div>

      {/* Note with clearer separation - Condensed */}
      <div className="mt-4 border-t pt-3 text-xs italic">
        <p><strong className="font-bold">NOTE:</strong> I have bought this built up/plot from BME Real Estate & Marketing through the concerned agency. I have thoroughly checked all records and terms & conditions and I am fully satisfied with them. In case of any objection, I shall not approach any court or governmental authority. I am fully responsible for any legal proceedings.</p>
      </div>

      {/* Signatures - Condensed spacing */}
      <div className="mt-4 grid grid-cols-3 gap-4 z-10 relative">
        <div className="border-t pt-2 text-center">
          <p className="text-xs font-medium">Client's Signature & Thumb</p>
        </div>
        <div className="border-t pt-2 text-center">
          <p className="text-xs font-medium">Witness Signature</p>
        </div>
        <div className="border-t pt-2 text-center">
          <p className="text-xs font-medium">Signature Agent</p>
        </div>
      </div>
      
      {/* Footer with fixed information - Condensed */}
      <div className="mt-4 text-center z-10 relative">
        <p className="text-xs text-gray-500">BISMILLAH BME REAL ESTATE & MARKETING</p>
        <p className="text-xs text-gray-500">
          STREET # 20, ALLAHBAKSH GOTH, AHSANABAD, SECTOR 10, KARACHI
        </p>
        <div className="flex justify-center gap-2 mt-1">
          <p className="text-xs">Site office: RAMZAN LATARI GOTH</p>
          <p className="text-xs">Scheme 42 Hawkes Bay Town Karachi West</p>
        </div>
        <div className="mt-2 pt-1 border-t">
          <p className="text-xs font-medium">MUHAMMAD ADNAN | 03002729083 | 03343543510</p>
        </div>
      </div>
    </div>
  );
};

export default ReceiptTemplate;
