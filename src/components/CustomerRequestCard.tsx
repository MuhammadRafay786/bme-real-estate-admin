
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CustomerRequest, Status } from "@/models/types";
import { toast } from "sonner";

interface CustomerRequestCardProps {
  request: CustomerRequest;
  onStatusChange: (id: number, status: Status) => void;
}

const statusColors = {
  ACTIVE: "bg-blue-500",
  COMPLETED: "bg-green-500",
  SOLD: "bg-purple-500",
  RENTED: "bg-amber-500",
  ARCHIVED: "bg-gray-500",
};

const typeColors = {
  RENT: "bg-bme-green text-white",
  PURCHASE: "bg-bme-gold text-bme-dark",
  SALE: "bg-blue-500 text-white",
};

const CustomerRequestCard: React.FC<CustomerRequestCardProps> = ({ request, onStatusChange }) => {
  const handleStatusChange = (status: Status) => {
    onStatusChange(request.id, status);
    toast.success(`Request status updated to ${status}`);
  };

  return (
    <Card className="h-full">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg">{request.name}</h3>
          <Badge className={typeColors[request.type]}>{request.type}</Badge>
        </div>
        <div className="text-sm text-muted-foreground mb-2">
          <p>Mobile: {request.mobile}</p>
          <p>Rooms: {request.rooms}</p>
          <p>Created: {new Date(request.createdAt).toLocaleDateString()}</p>
          {request.details && <p className="mt-2">{request.details}</p>}
        </div>
        <div className="mt-3 flex items-center">
          <span className="font-medium mr-2">Status:</span>
          <Badge variant="outline" className={statusColors[request.status]}>{request.status}</Badge>
        </div>
        {request.advancePaid > 0 && (
          <div className="mt-2">
            <span className="font-medium">Advance: </span>
            <span className="text-green-600 font-semibold">${request.advancePaid}</span>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 p-4 pt-0">
        <Link to={`/receipt/${request.id}`}>
          <Button variant="outline" size="sm">Generate Receipt</Button>
        </Link>
        <Button variant="outline" size="sm" className="ml-auto"
          onClick={() => handleStatusChange(request.status === "ACTIVE" ? "COMPLETED" : "ACTIVE")}
        >
          {request.status === "ACTIVE" ? "Mark Complete" : "Mark Active"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CustomerRequestCard;
