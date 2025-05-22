
import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CustomerRequest, RequestType, Source, Status } from "@/models/types";
import CustomerRequestCard from "@/components/CustomerRequestCard";
import { toast } from "sonner";

// Sample data for customer requests
const initialRequests: CustomerRequest[] = [
  {
    id: 1,
    name: "Ali Khan",
    mobile: "0300-1234567",
    type: "RENT",
    rooms: 2,
    details: "Looking for a 2 bedroom apartment in Bahria Town",
    budget: 25000,
    source: "WALK_IN",
    status: "ACTIVE",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    name: "Sara Ahmed",
    mobile: "0312-9876543",
    type: "PURCHASE",
    rooms: 3,
    details: "Wants to buy a house in DHA",
    budget: 5000000,
    source: "REFERRAL",
    status: "ACTIVE",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 3,
    name: "Hamza Ali",
    mobile: "0333-1122334",
    type: "SALE",
    rooms: 4,
    details: "Wants to sell his property in Gulberg",
    budget: 7500000,
    source: "WEBSITE",
    status: "COMPLETED",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 4,
    name: "Ayesha Khan",
    mobile: "0321-5566778",
    type: "RENT",
    rooms: 1,
    details: "Looking for a studio apartment in Johar Town",
    budget: 15000,
    source: "PHONE",
    status: "RENTED",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const Dashboard = () => {
  const [requests, setRequests] = useState<CustomerRequest[]>(initialRequests);
  const [filteredRequests, setFilteredRequests] = useState<CustomerRequest[]>(initialRequests);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState<Partial<CustomerRequest>>({});
  
  useEffect(() => {
    let result = requests;
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        req => req.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
               req.mobile.includes(searchTerm) ||
               (req.details && req.details.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    // Apply status filter
    if (filterStatus !== "all") {
      result = result.filter(req => req.status === filterStatus);
    }
    
    // Apply type filter
    if (filterType !== "all") {
      result = result.filter(req => req.type === filterType);
    }
    
    setFilteredRequests(result);
  }, [searchTerm, filterStatus, filterType, requests]);

  const handleEdit = (request: CustomerRequest) => {
    setEditForm(request);
    setIsEditDialogOpen(true);
  };
  
  const handleDelete = (id: number) => {
    setRequests(requests.filter(req => req.id !== id));
    toast.success("Request deleted successfully");
  };
  
  const handleUpdateRequest = () => {
    if (!editForm.id) return;
    
    setRequests(requests.map(req => 
      req.id === editForm.id ? { ...req, ...editForm } as CustomerRequest : req
    ));
    
    setIsEditDialogOpen(false);
    toast.success("Request updated successfully");
  };
  
  const handleStatusChange = (id: number, status: Status) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status } as CustomerRequest : req
    ));
    toast.success(`Request status updated to ${status}`);
  };
  
  return (
    <DashboardLayout title="Customer Requests Dashboard">
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <Input
          placeholder="Search by name, mobile or details"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="md:w-1/3"
        />
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="md:w-1/4">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="RENTED">Rented</SelectItem>
            <SelectItem value="SOLD">Sold</SelectItem>
            <SelectItem value="ARCHIVED">Archived</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="md:w-1/4">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="RENT">Rent</SelectItem>
            <SelectItem value="PURCHASE">Purchase</SelectItem>
            <SelectItem value="SALE">Sale</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRequests.map((request) => (
          <CustomerRequestCard
            key={request.id}
            request={request}
            onEdit={() => handleEdit(request)}
            onDelete={() => handleDelete(request.id)}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
      
      {filteredRequests.length === 0 && (
        <div className="text-center py-10">
          <p className="text-gray-500">No requests found. Try changing your filters.</p>
        </div>
      )}
      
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
              <Label htmlFor="source" className="text-right">
                Source
              </Label>
              <Select 
                value={editForm.source}
                onValueChange={(value) => setEditForm({...editForm, source: value as Source})}
              >
                <SelectTrigger className="col-span-3">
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
