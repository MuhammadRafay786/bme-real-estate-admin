
import React from "react";
import { CustomerRequest } from "@/models/types";

interface ReceiptTemplateProps {
  request: CustomerRequest;
  receiptNumber: string;
}

const ReceiptTemplate: React.FC<ReceiptTemplateProps> = ({
  request,
  receiptNumber,
}) => {
  return (
    <div className="max-w-3xl mx-auto bg-white p-8 shadow rounded">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-bme-green text-white p-2 rounded-full">
            <span className="font-bold">BME</span>
          </div>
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
      <div className="flex justify-between mt-4">
        <div>
          <p><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
        </div>
        <div>
          <p><span className="font-medium">Receipt No:</span> {receiptNumber}</p>
        </div>
      </div>

      {/* Client info */}
      <div className="mt-6 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Client's Name</label>
            <p className="border p-2 rounded">{request.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Contact</label>
            <p className="border p-2 rounded">{request.mobile}</p>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600">Address</label>
          <p className="border p-2 rounded h-12"></p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Area</label>
            <p className="border p-2 rounded"></p>
          </div>
          <div>
            <div className="flex items-center mt-6">
              <input type="checkbox" checked={request.type === "RENT"} readOnly />
              <span className="ml-2">Residential</span>
              
              <input type="checkbox" className="ml-4" checked={request.type === "PURCHASE" || request.type === "SALE"} readOnly />
              <span className="ml-2">Commercial</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Total Amount</label>
            <p className="border p-2 rounded"></p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Received Amount</label>
            <p className="border p-2 rounded font-bold">{request.advancePaid}</p>
          </div>
          <div className="flex gap-4 items-center">
            <div>
              <label className="block text-sm font-medium text-gray-600">Monthly Installment</label>
              <p className="border p-2 rounded"></p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">Fixed Installment</label>
              <p className="border p-2 rounded"></p>
            </div>
          </div>
        </div>
      </div>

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
      
      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-xs text-gray-500">BISMILLAH BME REAL ESTATE & MARKETING</p>
        <p className="text-xs text-gray-500">
          STREET # 20, ALLAHBAKSH GOTH, AHSANABAD, SECTOR 10, KARACHI
        </p>
        <div className="flex justify-center gap-4 mt-1">
          <p className="text-xs">Site office: RAMZAN LATARI GOTH</p>
          <p className="text-xs">Scheme 42 Hawkes Bay Town Karachi West</p>
        </div>
      </div>
    </div>
  );
};

export default ReceiptTemplate;
