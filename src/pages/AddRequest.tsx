
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CustomerRequest, Property, RequestType, Status } from "@/models/types";
import { toast } from "sonner";

// Sample data for auto-matching
const sampleProperties: Property[] = [
  {
    id: 1,
    type: "RENT",
    rooms: 2,
    rate: 15000,
    details: "2-room apartment in Sector 10, ground floor",
    location: "Sector 10, Karachi",
    isAvailable: true,
    createdAt: new Date("2024-04-15"),
  },
  {
    id: 2,
    type: "PURCHASE",
    rooms: 3,
    rate: 5000000,
    details: "3-room house with garage in Hawkes Bay Town",
    location: "Hawkes Bay Town, Karachi West",
    isAvailable: true,
    createdAt: new Date("2024-04-20"),
  },
  {
    id: 3,
    type: "SALE",
    rooms: 4,
    rate: 7500000,
    details: "4-room house with garden in Allahbaksh Goth",
    location: "Allahbaksh Goth, Karachi",
    isAvailable: false,
    createdAt: new Date("2024-03-10"),
  },
  {
    id: 4,
    type: "RENT",
    rooms: 2,
    rate: 18000,
    details: "2-room flat in Ramzan Latari Goth, first floor",
    location: "Ramzan Latari Goth, Scheme 42",
    isAvailable: false,
    createdAt: new Date("2024-04-05"),
  },
  {
    id: 5,
    type: "RENT",
    rooms: 3,
    rate: 25000,
    details: "3-room apartment in Sector 10, second floor",
    location: "Sector 10, Karachi",
    isAvailable: true,
    createdAt: new Date("2024-05-01"),
  }
];

const AddRequest = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<Partial<CustomerRequest>>({
    name: "",
    mobile: "",
    type: "RENT",
    rooms: 2,
    details: "",
    budget: 0,
    familyMembers: 1,
    preferredLocation: "",
    status: "ACTIVE",
  });
  
  const [matchingProperties, setMatchingProperties] = useState<Property[]>([]);
  
  // Update matching properties when form data changes
  useEffect(() => {
    if (formData.type && formData.rooms) {
      const matches = sampleProperties.filter(prop => 
        prop.type === formData.type && 
        prop.rooms === formData.rooms &&
        prop.isAvailable === true
      );
      setMatchingProperties(matches);
    } else {
      setMatchingProperties([]);
    }
  }, [formData.type, formData.rooms]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "budget" || name === "familyMembers" ? parseFloat(value) : value,
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: name === "rooms" || name === "familyMembers" ? parseInt(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add validation
    if (!formData.name || !formData.mobile || !formData.type) {
      toast.error("Please fill out all required fields");
      return;
    }
    
    // Generate a random ID for demo purposes
    const requestId = Math.floor(Math.random() * 1000) + 1;
    
    // Create new customer request object
    const newRequest: CustomerRequest = {
      id: requestId,
      name: formData.name || "",
      mobile: formData.mobile || "",
      type: formData.type as RequestType,
      rooms: formData.rooms || 2,
      details: formData.details,
      budget: formData.budget || 0,
      familyMembers: formData.familyMembers || 1,
      preferredLocation: formData.preferredLocation || "",
      status: formData.status as Status,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    // In a real app with state management, we would dispatch an action here
    // For this demo, we'll use localStorage to simulate persistent storage
    const existingRequests = localStorage.getItem('customerRequests');
    const requests = existingRequests ? JSON.parse(existingRequests) : [];
    requests.push(newRequest);
    localStorage.setItem('customerRequests', JSON.stringify(requests));
    
    toast.success("Customer request added successfully!");
    navigate(`/dashboard`);
  };

  return (
    <DashboardLayout title="Add New Request">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-6">
            <div className="bg-bme-green text-white p-4 rounded-t-lg -mt-6 -mx-6 mb-6">
              <h2 className="text-xl font-bold">New Customer Request</h2>
              <p className="text-sm opacity-80">Create a new customer property request</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Customer Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter customer name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number *</Label>
                  <Input
                    id="mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="Enter mobile number"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="type">Request Type *</Label>
                  <Select 
                    value={formData.type} 
                    onValueChange={(value) => handleSelectChange("type", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RENT">Rent</SelectItem>
                      <SelectItem value="PURCHASE">Purchase</SelectItem>
                      <SelectItem value="SALE">Sale</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="rooms">Number of Rooms *</Label>
                  <Select 
                    value={formData.rooms?.toString()} 
                    onValueChange={(value) => handleSelectChange("rooms", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select rooms" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                      <SelectItem value="5">5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="familyMembers">Number of Family Members</Label>
                  <Select 
                    value={formData.familyMembers?.toString()} 
                    onValueChange={(value) => handleSelectChange("familyMembers", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select family members" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="6">6+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="preferredLocation">Preferred Location</Label>
                  <Input
                    id="preferredLocation"
                    name="preferredLocation"
                    value={formData.preferredLocation}
                    onChange={handleInputChange}
                    placeholder="Enter preferred location"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget (PKR)</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">₨</span>
                    </div>
                    <Input
                      id="budget"
                      name="budget"
                      type="number"
                      value={formData.budget}
                      onChange={handleInputChange}
                      placeholder="0"
                      className="pl-8"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={formData.status} 
                    onValueChange={(value) => handleSelectChange("status", value as Status)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ACTIVE">Active</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                      <SelectItem value="RENTED">Rented</SelectItem>
                      <SelectItem value="SOLD">Sold</SelectItem>
                      <SelectItem value="ARCHIVED">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="details">Additional Details</Label>
                <Textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleInputChange}
                  placeholder="Enter any additional details about the request"
                  rows={4}
                />
              </div>
              
              {/* Auto-match section */}
              {matchingProperties.length > 0 && (
                <div className="bg-green-50 p-4 rounded-md border border-green-200">
                  <h3 className="text-lg font-medium text-green-800 mb-2">
                    {matchingProperties.length} matching properties found!
                  </h3>
                  <div className="space-y-3">
                    {matchingProperties.map((prop) => (
                      <div key={prop.id} className="bg-white p-3 rounded border flex justify-between items-center">
                        <div>
                          <p className="font-medium">{prop.rooms}-Room {prop.type === "RENT" ? "for Rent" : "for Sale"}</p>
                          <p className="text-sm text-gray-600">{prop.location}</p>
                          <p className="text-sm">{prop.details}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">₨{prop.rate.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">
                            {prop.type === "RENT" ? "per month" : "total"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="outline" onClick={() => navigate("/dashboard")}>
                  Reset
                </Button>
                <Button type="submit" className="bg-bme-green hover:bg-bme-green/90">
                  Create Request
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AddRequest;
