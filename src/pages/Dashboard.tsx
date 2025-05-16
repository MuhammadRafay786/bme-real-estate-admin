
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import CustomerRequestCard from "@/components/CustomerRequestCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomerRequest, Status, RequestType } from "@/models/types";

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
        setRequests(sampleRequests);
      }
    } else {
      setRequests(sampleRequests);
    }
  }, []);

  const handleStatusChange = (id: number, status: Status) => {
    const updatedRequests = requests.map(req => 
      req.id === id ? { ...req, status, updatedAt: new Date() } : req
    );
    setRequests(updatedRequests);
    
    // Update localStorage
    localStorage.setItem('customerRequests', JSON.stringify(updatedRequests));
  };

  const filteredRequests = requests.filter(req => {
    const matchesSearch = 
      req.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      req.mobile.includes(searchTerm) ||
      req.details?.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesType = activeTypeFilter === "ALL" || req.type === activeTypeFilter;
    const matchesStatus = activeStatusFilter === "ALL" || req.status === activeStatusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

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

      {filteredRequests.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No requests found matching your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRequests.map((request) => (
            <CustomerRequestCard
              key={request.id}
              request={request}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
      
      <div className="mt-6 text-center">
        <Link to="/receipts">
          <Button variant="outline" className="bg-bme-gold text-bme-dark hover:bg-bme-gold/90">
            Manage Receipts
          </Button>
        </Link>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
