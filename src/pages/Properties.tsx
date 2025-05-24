import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Property, RequestType } from "@/models/types";
import { toast } from "sonner";

// Sample data for demonstration with UUID strings
const sampleProperties: Property[] = [
  {
    id: "prop-1",
    title: "2-Room Apartment",
    type: "RENT",
    rooms: 2,
    price: 15000,
    details: "2-room apartment in Sector 10, ground floor",
    location: "Sector 10, Karachi",
    status: "AVAILABLE",
    createdAt: new Date("2024-04-15"),
    updatedAt: new Date("2024-04-15"),
    isAvailable: true,
  },
  {
    id: "prop-2",
    title: "3-Room House",
    type: "PURCHASE",
    rooms: 3,
    price: 5000000,
    details: "3-room house with garage in Hawkes Bay Town",
    location: "Hawkes Bay Town, Karachi West",
    status: "AVAILABLE",
    createdAt: new Date("2024-04-20"),
    updatedAt: new Date("2024-04-20"),
    isAvailable: true,
    ownerName: "Ahmed Khan",
    ownerContact: "+92 300-1234567"
  },
  {
    id: "prop-3",
    title: "4-Room House",
    type: "SALE",
    rooms: 4,
    price: 7500000,
    details: "4-room house with garden in Allahbaksh Goth",
    location: "Allahbaksh Goth, Karachi",
    status: "SOLD",
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-10"),
    isAvailable: false,
    ownerName: "Fatima Bibi",
    ownerContact: "+92 321-7654321"
  },
  {
    id: "prop-4",
    title: "2-Room Flat",
    type: "RENT",
    rooms: 2,
    price: 18000,
    details: "2-room flat in Ramzan Latari Goth, first floor",
    location: "Ramzan Latari Goth, Scheme 42",
    status: "RENTED",
    createdAt: new Date("2024-04-05"),
    updatedAt: new Date("2024-04-05"),
    isAvailable: false,
  }
];

const Properties = () => {
  // Load properties from localStorage or use sample data
  const loadProperties = () => {
    const stored = localStorage.getItem('properties');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Convert string dates back to Date objects and ensure string IDs
        return parsed.map((prop: any) => ({
          ...prop,
          id: prop.id?.toString() || `prop-${Date.now()}-${Math.random()}`,
          createdAt: new Date(prop.createdAt),
          updatedAt: new Date(prop.updatedAt)
        }));
      } catch (error) {
        console.error("Error loading properties:", error);
        return sampleProperties;
      }
    }
    return sampleProperties;
  };
  
  const [properties, setProperties] = useState<Property[]>(loadProperties());
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTypeFilter, setActiveTypeFilter] = useState<RequestType | "ALL">("ALL");
  const [availabilityFilter, setAvailabilityFilter] = useState<boolean | "ALL">("ALL");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // New property form state
  const [newProperty, setNewProperty] = useState<Partial<Property>>({
    type: "RENT",
    rooms: 2,
    price: 15000,
    status: "AVAILABLE",
    isAvailable: true,
    ownerName: "",
    ownerContact: "",
  });

  // Save properties to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('properties', JSON.stringify(properties));
  }, [properties]);

  const handleToggleAvailability = (id: string) => {
    setProperties(properties.map(prop => 
      prop.id === id ? { 
        ...prop, 
        isAvailable: !prop.isAvailable,
        status: prop.isAvailable ? "RENTED" : "AVAILABLE"
      } : prop
    ));
  };

  const handleAddProperty = () => {
    // Add validation here
    if (!newProperty.type || !newProperty.rooms || !newProperty.price) {
      toast.error("Please fill out all required fields");
      return;
    }

    const newId = `prop-${Date.now()}-${Math.random()}`;
    
    const propertyToAdd: Property = {
      id: newId,
      title: `${newProperty.rooms}-Room ${newProperty.type === "RENT" ? "for Rent" : "for Sale"}`,
      type: newProperty.type as RequestType,
      rooms: newProperty.rooms as number,
      price: newProperty.price as number,
      details: newProperty.details || "",
      location: newProperty.location || "",
      status: newProperty.status || "AVAILABLE",
      isAvailable: newProperty.isAvailable || true,
      createdAt: new Date(),
      updatedAt: new Date(),
      ownerName: newProperty.ownerName || undefined,
      ownerContact: newProperty.ownerContact || undefined
    };
    
    setProperties([...properties, propertyToAdd]);
    toast.success("Property added successfully");
    setIsAddDialogOpen(false);
    
    // Reset the form
    setNewProperty({
      type: "RENT",
      rooms: 2,
      price: 15000,
      status: "AVAILABLE",
      isAvailable: true,
    });
  };

  const handleEdit = (property: Property) => {
    setSelectedProperty(property);
    setNewProperty({
      type: property.type,
      rooms: property.rooms,
      price: property.price,
      details: property.details,
      location: property.location,
      status: property.status,
      isAvailable: property.isAvailable,
      ownerName: property.ownerName,
      ownerContact: property.ownerContact
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateProperty = () => {
    if (!selectedProperty) return;
    
    const updatedProperties = properties.map(prop => 
      prop.id === selectedProperty.id
        ? { 
            ...prop, 
            type: newProperty.type as RequestType,
            rooms: newProperty.rooms as number,
            price: newProperty.price as number,
            details: newProperty.details || "",
            location: newProperty.location || "",
            status: newProperty.status as Property["status"],
            isAvailable: newProperty.isAvailable as boolean,
            ownerName: newProperty.ownerName || undefined,
            ownerContact: newProperty.ownerContact || undefined,
            updatedAt: new Date()
          }
        : prop
    );
    
    setProperties(updatedProperties);
    toast.success("Property updated successfully");
    setIsEditDialogOpen(false);
    setSelectedProperty(null);
  };

  const handleDelete = (id: string) => {
    setProperties(properties.filter(prop => prop.id !== id));
  };

  const filteredProperties = properties.filter(prop => {
    const matchesSearch = 
      prop.location?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      prop.details?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.ownerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.ownerContact?.includes(searchTerm);
      
    const matchesType = activeTypeFilter === "ALL" || prop.type === activeTypeFilter;
    const matchesAvailability = availabilityFilter === "ALL" || prop.isAvailable === availabilityFilter;
    
    return matchesSearch && matchesType && matchesAvailability;
  });

  const propertyForm = (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="type" className="text-right">
          Type
        </Label>
        <Select 
          value={newProperty.type}
          onValueChange={(value) => setNewProperty({...newProperty, type: value as RequestType})}
        >
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="RENT">For Rent</SelectItem>
            <SelectItem value="SALE">For Sale</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="rooms" className="text-right">
          Rooms
        </Label>
        <Select 
          value={newProperty.rooms?.toString()}
          onValueChange={(value) => setNewProperty({...newProperty, rooms: parseInt(value)})}
        >
          <SelectTrigger className="col-span-3">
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
      
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="price" className="text-right">
          Price
        </Label>
        <Input
          id="price"
          type="number"
          value={newProperty.price}
          onChange={(e) => setNewProperty({...newProperty, price: parseFloat(e.target.value)})}
          className="col-span-3"
        />
      </div>
      
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="location" className="text-right">
          Location
        </Label>
        <Input
          id="location"
          value={newProperty.location || ""}
          onChange={(e) => setNewProperty({...newProperty, location: e.target.value})}
          className="col-span-3"
        />
      </div>
      
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="ownerName" className="text-right">
          Owner Name (Optional)
        </Label>
        <Input
          id="ownerName"
          value={newProperty.ownerName || ""}
          onChange={(e) => setNewProperty({...newProperty, ownerName: e.target.value})}
          className="col-span-3"
          placeholder="Optional"
        />
      </div>
      
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="ownerContact" className="text-right">
          Owner Contact
        </Label>
        <Input
          id="ownerContact"
          value={newProperty.ownerContact || ""}
          onChange={(e) => setNewProperty({...newProperty, ownerContact: e.target.value})}
          className="col-span-3"
          placeholder="Phone number"
        />
      </div>
      
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="details" className="text-right">
          Details
        </Label>
        <Input
          id="details"
          value={newProperty.details || ""}
          onChange={(e) => setNewProperty({...newProperty, details: e.target.value})}
          className="col-span-3"
        />
      </div>
    </div>
  );

  return (
    <DashboardLayout title="Properties">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold mb-2 sm:mb-0">Available Properties</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-bme-green hover:bg-bme-green/90">+ Add Property</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Property</DialogTitle>
              <DialogDescription>
                Add a new property to your listings
              </DialogDescription>
            </DialogHeader>
            
            {propertyForm}
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleAddProperty}>Add Property</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-6">
        <Input
          placeholder="Search by location, details, or owner..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      <div className="mb-6">
        <Tabs defaultValue="ALL">
          <div className="mb-4">
            <h3 className="text-sm font-medium mb-2 text-gray-500">Filter by Type</h3>
            <TabsList className="grid grid-cols-3 max-w-md">
              <TabsTrigger 
                value="ALL"
                onClick={() => setActiveTypeFilter("ALL")}
              >
                All
              </TabsTrigger>
              <TabsTrigger 
                value="RENT" 
                onClick={() => setActiveTypeFilter("RENT")}
              >
                For Rent
              </TabsTrigger>
              <TabsTrigger 
                value="SALE" 
                onClick={() => setActiveTypeFilter("SALE")}
              >
                For Sale
              </TabsTrigger>
            </TabsList>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-2 text-gray-500">Filter by Availability</h3>
            <TabsList className="grid grid-cols-3 max-w-md">
              <TabsTrigger 
                value="ALL_AVAIL" 
                onClick={() => setAvailabilityFilter("ALL")}
              >
                All
              </TabsTrigger>
              <TabsTrigger 
                value="AVAILABLE" 
                onClick={() => setAvailabilityFilter(true)}
              >
                Available
              </TabsTrigger>
              <TabsTrigger 
                value="UNAVAILABLE" 
                onClick={() => setAvailabilityFilter(false)}
              >
                Not Available
              </TabsTrigger>
            </TabsList>
          </div>
        </Tabs>
      </div>

      {filteredProperties.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No properties found matching your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onToggleAvailability={handleToggleAvailability}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Edit Property Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Property</DialogTitle>
            <DialogDescription>
              Update property details
            </DialogDescription>
          </DialogHeader>
          
          {propertyForm}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdateProperty}>Update Property</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Properties;
