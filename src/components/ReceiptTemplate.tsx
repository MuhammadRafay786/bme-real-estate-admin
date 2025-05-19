
import React from "react";
import { CustomerRequest } from "@/models/types";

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
  };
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
    isRental: true
  }
}) => {
  const totalAmount = additionalData.totalAmount > 0 ? additionalData.totalAmount : request.budget * 2;
  const balanceAmount = totalAmount - (request.budget || 0);

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 shadow rounded relative">
      {/* Dense Watermark Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `url('/lovable-uploads/4c634194-92d0-4110-a291-a12664cdc9f4.png')`, 
          backgroundRepeat: 'repeat', 
          backgroundSize: '60px', // Smaller size for more density
          opacity: 0.08
        }}></div>
      </div>
      
      {/* Diagonal watermarks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0" style={{
          background: `repeating-linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.02),
            rgba(0, 0, 0, 0.02) 10px,
            rgba(0, 0, 0, 0.04) 10px,
            rgba(0, 0, 0, 0.04) 20px
          )`
        }}></div>
      </div>
      
      {/* Multiple Logo watermarks scattered throughout */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(9)].map((_, i) => (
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
              src="/lovable-uploads/5203b27f-e93d-4590-b059-57ba21d9ace6.png" 
              alt="BME Logo" 
              className="h-16 opacity-[0.04]"
            />
          </div>
        ))}
      </div>
      
      {/* Extra central watermark */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <img 
          src="/lovable-uploads/5203b27f-e93d-4590-b059-57ba21d9ace6.png" 
          alt="BME Logo" 
          className="h-64 opacity-[0.06] rotate-12"
        />
      </div>
      
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <img 
            src="/lovable-uploads/5203b27f-e93d-4590-b059-57ba21d9ace6.png" 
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

      {/* Client info */}
      <div className="mt-6 space-y-3 z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Client's Name</label>
            <p className="border p-2 rounded">{request.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Father's Name</label>
            <p className="border p-2 rounded">{additionalData.fatherName}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Contact</label>
            <p className="border p-2 rounded">{request.mobile}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">NIC Number</label>
            <p className="border p-2 rounded">{additionalData.nicNumber}</p>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600">Address</label>
          <p className="border p-2 rounded h-12">{additionalData.address}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Area</label>
            <p className="border p-2 rounded">{additionalData.area}</p>
          </div>
          <div>
            <div className="flex items-center mt-6">
              <input type="checkbox" checked={additionalData.isRental} readOnly />
              <span className="ml-2">RENT</span>
              
              <input type="checkbox" className="ml-4" checked={!additionalData.isRental} readOnly />
              <span className="ml-2">PURCHASE</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Plot No.</label>
            <p className="border p-2 rounded">{additionalData.plotNo}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Total Amount</label>
            <p className="border p-2 rounded">₨{totalAmount.toLocaleString()}</p>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600">Details</label>
          <p className="border p-2 rounded min-h-12">{additionalData.details}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Received Amount</label>
            <p className="border p-2 rounded font-bold">₨{(request.budget || 0).toLocaleString()}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">Balance</label>
              <p className="border p-2 rounded">₨{balanceAmount.toLocaleString()}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">{request.type === "RENT" ? "Monthly" : "Fixed"} Installment</label>
              <p className="border p-2 rounded"></p>
            </div>
          </div>
        </div>
        
        {request.familyMembers > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">Family Members</label>
              <p className="border p-2 rounded">{request.familyMembers}</p>
            </div>
          </div>
        )}
      </div>

      {/* Note with clearer separation */}
      <div className="mt-8 border-t pt-4 text-sm italic">
        <p className="mb-4"><strong className="font-bold">NOTE:</strong> I have bought this built up/plot from BME Real Estate & Marketing through the concerned agency. I have thoroughly checked all records and terms & conditions and I am fully satisfied with them. In case of any objection, I shall not approach any court or governmental authority. I am fully responsible for any legal proceedings.</p>
      </div>

      {/* Signatures with more spacing */}
      <div className="mt-8 grid grid-cols-3 gap-4 z-10 relative">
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
      
      {/* Footer with fixed information */}
      <div className="mt-8 text-center z-10 relative">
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
  );
};

export default ReceiptTemplate;
