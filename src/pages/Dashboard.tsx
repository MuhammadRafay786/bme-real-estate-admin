
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import CustomerRequestCard from "@/components/CustomerRequestCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomerRequest, Status, RequestType } from "@/models/types";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { toast } from "sonner";

// Sample data for demonstration
const sampleRequests: CustomerRequest[] = [
  {
    id: 1,
    name: "Muhammad Ali",
    mobile: "+92-300-1234567",
    type: "RENT",
    rooms: 2,
    details: "Looking for a 2-room apartment in Sector 10",
    advancePaid: 10000,
    status: "ACTIVE",
    createdAt: new Date("2024-05-10"),
    updatedAt: new Date("2024-05-10")
  },
  {
    id: 2,
    name: "Fatima Khan",
    mobile: "+92-333-7654321",
    type: "PURCHASE",
    rooms: 3,
    details: "Interested in buying a 3-room house in Hawkes Bay Town",
    advancePaid: 50000,
    status: "ACTIVE",
    createdAt: new Date("2024-05-12"),
    updatedAt: new Date("2024-05-12")
  },
  {
    id: 3,
    name: "Ahmed Raza",
    mobile: "+92-321-9876543",
    type: "SALE",
    rooms: 4,
    details: "Wants to sell property in Allahbaksh Goth",
    advancePaid: 0,
    status: "COMPLETED",
    createdAt: new Date("2024-05-05"),
    updatedAt: new Date("2024-05-08")
  },
  {
    id: 4,
    name: "Zainab Bibi",
    mobile: "+92-345-1122334",
    type: "RENT",
    rooms: 2,
    details: "Looking for a 2-room flat near Karachi West",
    advancePaid: 15000,
    status: "RENTED",
    createdAt: new Date("2024-05-01"),
    updatedAt: new Date("2024-05-03")
  }
];

const Dashboard = () => {
  const [requests, setRequests] = useState<CustomerRequest[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTypeFilter, setActiveTypeFilter] = useState<RequestType | "ALL">("ALL");
  const [activeStatusFilter, setActiveStatusFilter] = useState<Status | "ALL">("ALL");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<CustomerRequest | null>(null);
  const [editForm, setEditForm] = useState<Partial<CustomerRequest>>({});
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");

  // Load requests from localStorage or use sample data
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
        setRequests(formattedRequests);
      } catch (error) {
        console.error("Error parsing stored requests:", error);
        setRequests([]);
      }
    } else {
      setRequests([]);
    }
  }, []);

  // Save to localStorage whenever requests change
  useEffect(() => {
    if (requests.length > 0) {
      localStorage.setItem('customerRequests', JSON.stringify(requests));
    }
  }, [requests]);

  const handleStatusChange = (id: number, status: Status) => {
    const updatedRequests = requests.map(req => 
      req.id === id ? { ...req, status, updatedAt: new Date() } : req
    );
    setRequests(updatedRequests);
    
    if (status === "COMPLETED") {
      toast.success("Request marked as completed and moved to completed section");
      setActiveTab("completed");
    } else {
      toast.success("Request status updated");
    }
  };

  const handleDelete = (id: number) => {
    const updatedRequests = requests.filter(req => req.id !== id);
    setRequests(updatedRequests);
  };

  const handleEdit = (request: CustomerRequest) => {
    setSelectedRequest(request);
    setEditForm({
      name: request.name,
      mobile: request.mobile,
      type: request.type,
      rooms: request.rooms,
      details: request.details,
      budget: request.budget,
      familyMembers: request.familyMembers,
      preferredLocation: request.preferredLocation,
      status: request.status
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateRequest = () => {
    if (!selectedRequest || !editForm.name || !editForm.mobile) {
      toast.error("Please fill out all required fields");
      return;
    }

    const updatedRequests = requests.map(req => 
      req.id === selectedRequest.id
        ? { 
            ...req, 
            name: editForm.name || req.name,
            mobile: editForm.mobile || req.mobile,
            type: editForm.type || req.type,
            rooms: editForm.rooms || req.rooms,
            details: editForm.details || req.details,
            budget: editForm.budget !== undefined ? editForm.budget : req.budget,
            familyMembers: editForm.familyMembers !== undefined ? editForm.familyMembers : req.familyMembers,
            preferredLocation: editForm.preferredLocation || req.preferredLocation,
            status: editForm.status || req.status,
            updatedAt: new Date()
          }
        : req
    );
    
    setRequests(updatedRequests);
    toast.success("Customer request updated successfully");
    setIsEditDialogOpen(false);
    setSelectedRequest(null);
  };

  // Filter requests based on search term, type, and status
  const filteredRequests = requests.filter(req => {
    const matchesSearch = 
      req.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      req.mobile.includes(searchTerm) ||
      req.details?.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesType = activeTypeFilter === "ALL" || req.type === activeTypeFilter;
    const matchesStatus = activeStatusFilter === "ALL" || req.status === activeStatusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Separate active and completed requests
  const activeRequests = filteredRequests.filter(req => req.status !== "COMPLETED");
  const completedRequests = filteredRequests.filter(req => req.status === "COMPLETED");

  return (
    <DashboardLayout title="Dashboard">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold mb-2 sm:mb-0">Customer Requests</h2>
        <Link to="/add-request">
          <Button className="bg-bme-green hover:bg-bme-green/90">+ New Request</Button>
        </Link>
      </div>

      <div className="mb-6">
        <Input
          placeholder="Search by name, mobile or details..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      <div className="mb-6">
        <Tabs defaultValue="ALL" className="w-full">
          <div className="mb-4">
            <h3 className="text-sm font-medium mb-2 text-gray-500">Filter by Type</h3>
            <TabsList className="grid grid-cols-4 max-w-md">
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
                Rent
              </TabsTrigger>
              <TabsTrigger 
                value="PURCHASE" 
                onClick={() => setActiveTypeFilter("PURCHASE")}
              >
                Purchase
              </TabsTrigger>
              <TabsTrigger 
                value="SALE" 
                onClick={() => setActiveTypeFilter("SALE")}
              >
                Sale
              </TabsTrigger>
            </TabsList>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-2 text-gray-500">Filter by Status</h3>
            <TabsList className="grid w-full grid-cols-5 max-w-2xl">
              <TabsTrigger 
                value="ALL_STATUS" 
                onClick={() => setActiveStatusFilter("ALL")}
              >
                All
              </TabsTrigger>
              <TabsTrigger 
                value="ACTIVE" 
                onClick={() => setActiveStatusFilter("ACTIVE")}
              >
                Active
              </TabsTrigger>
              <TabsTrigger 
                value="COMPLETED" 
                onClick={() => setActiveStatusFilter("COMPLETED")}
              >
                Completed
              </TabsTrigger>
              <TabsTrigger 
                value="RENTED" 
                onClick={() => setActiveStatusFilter("RENTED")}
              >
                Rented
              </TabsTrigger>
              <TabsTrigger 
                value="ARCHIVED" 
                onClick={() => setActiveStatusFilter("ARCHIVED")}
              >
                Archived
              </TabsTrigger>
            </TabsList>
          </div>
        </Tabs>
      </div>

      {/* Tab navigation for Active and Completed sections */}
      <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as "active" | "completed")} className="mb-6">
        <TabsList>
          <TabsTrigger value="active">Active Requests ({activeRequests.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed Requests ({completedRequests.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="mt-6">
          {activeRequests.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500">No active requests found matching your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeRequests.map((request) => (
                <CustomerRequestCard
                  key={request.id}
                  request={request}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="completed" className="mt-6">
          {completedRequests.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500">No completed requests found matching your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedRequests.map((request) => (
                <CustomerRequestCard
                  key={request.id}
                  request={request}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
      
      <div className="mt-6 text-center">
        <Link to="/receipts">
          <Button variant="outline" className="bg-bme-gold text-bme-dark hover:bg-bme-gold/90">
            Manage Receipts
          </Button>
        </Link>
      </div>

      {/* Edit Request Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Customer Request</DialogTitle>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={editForm.name || ""}
                onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                className="col-span-3"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="mobile" className="text-right">
                Mobile
              </Label>
              <Input
                id="mobile"
                value={editForm.mobile || ""}
                onChange={(e) => setEditForm({...editForm, mobile: e.target.value})}
                className="col-span-3"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="type" className="text-right">
                Type
              </Label>
              <Select 
                value={editForm.type}
                onValueChange={(value) => setEditForm({...editForm, type: value as RequestType})}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RENT">Rent</SelectItem>
                  <SelectItem value="PURCHASE">Purchase</SelectItem>
                  <SelectItem value="SALE">Sale</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="rooms" className="text-right">
                Rooms
              </Label>
              <Select 
                value={editForm.rooms?.toString()}
                onValueChange={(value) => setEditForm({...editForm, rooms: parseInt(value)})}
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
              <Label htmlFor="familyMembers" className="text-right">
                Family Members
              </Label>
              <Select 
                value={editForm.familyMembers?.toString()}
                onValueChange={(value) => setEditForm({...editForm, familyMembers: parseInt(value)})}
              >
                <SelectTrigger className="col-span-3">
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

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="preferredLocation" className="text-right">
                Preferred Location
              </Label>
              <Input
                id="preferredLocation"
                value={editForm.preferredLocation || ""}
                onChange={(e) => setEditForm({...editForm, preferredLocation: e.target.value})}
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="budget" className="text-right">
                Budget
              </Label>
              <Input
                id="budget"
                type="number"
                value={editForm.budget || 0}
                onChange={(e) => setEditForm({...editForm, budget: parseFloat(e.target.value)})}
                className="col-span-3"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
              <Select 
                value={editForm.status}
                onValueChange={(value) => setEditForm({...editForm, status: value as Status})}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                  <SelectItem value="SOLD">Sold</SelectItem>
                  <SelectItem value="RENTED">Rented</SelectItem>
                  <SelectItem value="ARCHIVED">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="details" className="text-right">
                Details
              </Label>
              <Input
                id="details"
                value={editForm.details || ""}
                onChange={(e) => setEditForm({...editForm, details: e.target.value})}
                className="col-span-3"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdateRequest}>Update Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Dashboard;
