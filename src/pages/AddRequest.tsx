import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import DashboardLayout from "@/components/DashboardLayout";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CustomerRequest, RequestType, Source, Status } from "@/models/types";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";

const AddRequest = () => {
  const [formData, setFormData] = useState<Partial<CustomerRequest>>({
    name: "",
    mobile: "",
    type: "RENT",
    rooms: 1,
    budget: 0,
    familyMembers: 1,
    preferredLocation: "",
    source: "WALK_IN",
    status: "ACTIVE",
    details: ""
  });

  const [availableProperties, setAvailableProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch available properties when room count or type changes
  useEffect(() => {
    const fetchProperties = async () => {
      if (!formData.rooms || !formData.type) return;
      
      console.log("Fetching properties for:", formData.rooms, "rooms, type:", formData.type);
      setIsLoading(true);
      
      try {
        const { data, error } = await supabase
          .from('properties')
          .select('*')
          .eq('rooms', formData.rooms)
          .eq('status', 'AVAILABLE')
          .eq('type', formData.type);
        
        if (error) {
          console.error("Error fetching properties:", error);
          setAvailableProperties([]);
        } else {
          console.log("Found properties:", data);
          setAvailableProperties(data || []);
        }
      } catch (error) {
        console.error("Unexpected error:", error);
        setAvailableProperties([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, [formData.rooms, formData.type]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSelectChange = (name: string, value: any) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.mobile || !formData.type || !formData.source) {
      toast.error("Please fill all required fields");
      return;
    }

    setIsLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('customer_requests')
        .insert({
          name: formData.name,
          mobile: formData.mobile,
          type: formData.type as string,
          rooms: formData.rooms || 1,
          budget: formData.budget || 0,
          family_members: formData.familyMembers,
          preferred_location: formData.preferredLocation,
          source: formData.source as string,
          status: formData.status as string,
          details: formData.details,
          available_properties: availableProperties.map(p => p.id)
        })
        .select();
      
      if (error) throw error;
      
      toast.success("Request added successfully");
      
      // Reset form
      setFormData({
        name: "",
        mobile: "",
        type: "RENT",
        rooms: 1,
        budget: 0,
        familyMembers: 1,
        preferredLocation: "",
        source: "WALK_IN",
        status: "ACTIVE",
        details: ""
      });
      
      setAvailableProperties([]);
    } catch (error: any) {
      toast.error(`Failed to add request: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout title="Add New Request">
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
              value={formData.type as string} 
              onValueChange={(value) => handleSelectChange("type", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="RENT">RENT</SelectItem>
                <SelectItem value="PURCHASE">PURCHASE</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="source">Source *</Label>
            <Select 
              value={formData.source as string} 
              onValueChange={(value) => handleSelectChange("source", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="WALK_IN">Walk In</SelectItem>
                <SelectItem value="REFERRAL">Referral</SelectItem>
                <SelectItem value="WEBSITE">Website</SelectItem>
                <SelectItem value="PHONE">Phone</SelectItem>
                <SelectItem value="OFFICE">Office</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="rooms">Number of Rooms *</Label>
            <Select 
              value={formData.rooms?.toString() || "1"} 
              onValueChange={(value) => handleSelectChange("rooms", parseInt(value))}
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
            <Input
              id="familyMembers"
              name="familyMembers"
              type="number"
              value={formData.familyMembers}
              onChange={handleInputChange}
              placeholder="Enter number of family members"
              min="1"
            />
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
              value={formData.status as string} 
              onValueChange={(value) => handleSelectChange("status", value as Status)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
                <SelectItem value="ARCHIVED">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="details">Additional Details</Label>
          <Input
            id="details"
            name="details"
            value={formData.details}
            onChange={handleInputChange}
            placeholder="Enter any additional details"
          />
        </div>

        {/* Display Available Properties */}
        {availableProperties.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-4 text-bme-green">Available Properties ({availableProperties.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden border-bme-green/20 hover:border-bme-green/40 transition-colors">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-bme-green">{property.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{property.location}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm bg-bme-green/10 px-2 py-1 rounded">{property.rooms} Room{property.rooms > 1 ? 's' : ''}</span>
                      <span className="font-medium text-bme-green">₨{property.price?.toLocaleString()}</span>
                    </div>
                    {property.description && (
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">{property.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {isLoading && formData.rooms && formData.type && (
          <div className="mt-4 text-center">
            <p className="text-gray-500">Loading available properties...</p>
          </div>
        )}

        {!isLoading && formData.rooms && formData.type && availableProperties.length === 0 && (
          <div className="mt-4 text-center">
            <p className="text-gray-500">No properties available for {formData.rooms} room(s) {formData.type.toLowerCase()}</p>
          </div>
        )}

        <Button type="submit" className="w-full md:w-auto bg-bme-green hover:bg-bme-green/90" disabled={isLoading}>
          {isLoading ? "Adding..." : "Add Request"}
        </Button>
      </form>
    </DashboardLayout>
  );
};

export default AddRequest;
