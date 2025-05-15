
import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Property } from "@/models/types";
import { Building } from "lucide-react";
import { toast } from "sonner";

interface PropertyCardProps {
  property: Property;
  onToggleAvailability: (id: number) => void;
}

const typeColors = {
  RENT: "bg-bme-green text-white",
  PURCHASE: "bg-bme-gold text-bme-dark",
  SALE: "bg-blue-500 text-white",
};

const PropertyCard: React.FC<PropertyCardProps> = ({ 
  property, 
  onToggleAvailability 
}) => {
  const handleToggleAvailability = () => {
    onToggleAvailability(property.id);
    toast.success(`Property marked as ${property.isAvailable ? 'unavailable' : 'available'}`);
  };

  return (
    <Card className="h-full">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
            <Building className="h-5 w-5 text-bme-green" />
            <h3 className="font-semibold text-lg">{property.rooms}-Room</h3>
          </div>
          <Badge className={typeColors[property.type]}>{property.type}</Badge>
        </div>
        
        <div className="mt-2">
          <p className="text-xl font-semibold">${property.rate.toLocaleString()}</p>
          {property.location && <p className="text-sm text-muted-foreground mt-1">{property.location}</p>}
          {property.details && <p className="text-sm mt-2">{property.details}</p>}
        </div>
        
        <div className="mt-3">
          <Badge variant={property.isAvailable ? "outline" : "secondary"}>
            {property.isAvailable ? "Available" : "Not Available"}
          </Badge>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={handleToggleAvailability} 
          variant={property.isAvailable ? "outline" : "default"} 
          className="w-full"
        >
          {property.isAvailable ? "Mark as Unavailable" : "Mark as Available"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PropertyCard;
