
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { FlyerTemplate } from "@/components/flyer/FlyerTemplate";
import { toPng } from "html-to-image";

interface FlyerData {
  headline: string;
  description: string;
  design_theme: string;
  cta: string;
}

const MakeFlyers = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    propertyTitle: "",
    price: "",
    location: "",
    features: "",
    propertyType: "RENT" as "RENT" | "PURCHASE",
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [flyerData, setFlyerData] = useState<FlyerData | null>(null);
  
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  
  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const generateFlyer = async () => {
    if (!formData.propertyTitle || !formData.price || !formData.location) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    setIsGenerating(true);
    
    try {
      // Mock API call for now - in a real implementation, this would call the OpenAI API
      const mockResponse = await mockGenerateFlyer(formData);
      setFlyerData(mockResponse);
      toast.success("Flyer generated successfully!");
    } catch (error) {
      console.error("Error generating flyer:", error);
      toast.error("Failed to generate flyer. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };
  
  const downloadFlyer = async () => {
    const flyerElement = document.getElementById('flyer-template');
    if (!flyerElement) {
      toast.error("Flyer template not found");
      return;
    }
    
    try {
      toast.info("Generating PNG, please wait...");
      
      const dataUrl = await toPng(flyerElement, {
        quality: 0.95,
        pixelRatio: 2,
        cacheBust: true,
      });
      
      // Create download link
      const link = document.createElement('a');
      link.download = `${formData.propertyTitle.replace(/\s+/g, '-').toLowerCase()}-flyer.png`;
      link.href = dataUrl;
      link.click();
      
      toast.success("Flyer downloaded successfully!");
    } catch (error) {
      console.error("Error downloading flyer:", error);
      toast.error("Failed to download flyer. Please try again.");
    }
  };

  // Mock function to simulate OpenAI response
  const mockGenerateFlyer = async (data: any): Promise<FlyerData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const isRental = data.propertyType === "RENT";
    
    // Mock response based on input data
    return {
      headline: isRental 
        ? `Luxury ${data.propertyTitle} For Rent in ${data.location}`
        : `Exclusive ${data.propertyTitle} For Sale in ${data.location}`,
      description: `This stunning property offers everything you need for comfortable living. Located in the heart of ${data.location}, this ${data.propertyTitle.toLowerCase()} features ${data.features || "modern amenities and beautiful surroundings"}. Don't miss this opportunity to make it yours ${isRental ? "today" : "forever"}!`,
      design_theme: isRental ? "blue-green" : "brown-gold",
      cta: isRental ? "Rent Now" : "Buy Now"
    };
  };

  return (
    <DashboardLayout title="Make Flyers">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Card */}
          <Card>
            <CardContent className="p-6">
              <div className="bg-bme-green text-white p-4 rounded-t-lg -mt-6 -mx-6 mb-6">
                <h2 className="text-xl font-bold">Create Property Flyer</h2>
                <p className="text-sm opacity-80">Generate professional marketing materials</p>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="propertyTitle">Property Title *</Label>
                  <Input
                    id="propertyTitle"
                    name="propertyTitle"
                    value={formData.propertyTitle}
                    onChange={handleInputChange}
                    placeholder="e.g., Modern 3-Bedroom Apartment"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="price">Price *</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">₨</span>
                    </div>
                    <Input
                      id="price"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="e.g., 15,000 (monthly) or 5,000,000 (total)"
                      className="pl-8"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Sector 10, Karachi"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="features">Key Features (comma-separated)</Label>
                  <Textarea
                    id="features"
                    name="features"
                    value={formData.features}
                    onChange={handleInputChange}
                    placeholder="e.g., Spacious rooms, Modern kitchen, 24/7 security, Garden view"
                    rows={3}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select 
                    value={formData.propertyType} 
                    onValueChange={(value) => handleSelectChange("propertyType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RENT">FOR RENT</SelectItem>
                      <SelectItem value="PURCHASE">FOR SALE</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="pt-4">
                  <Button 
                    onClick={generateFlyer} 
                    className="w-full bg-bme-green hover:bg-bme-green/90"
                    disabled={isGenerating}
                  >
                    {isGenerating ? "Generating Flyer..." : "Generate Flyer"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Preview Card */}
          <Card className="min-h-[600px]">
            <CardContent className="p-6 h-full">
              <div className="bg-bme-gold text-bme-dark p-4 rounded-t-lg -mt-6 -mx-6 mb-6">
                <h2 className="text-xl font-bold">Flyer Preview</h2>
                <p className="text-sm opacity-80">Preview and download your flyer</p>
              </div>
              
              <div className="flex flex-col h-[calc(100%-6rem)] justify-between">
                <div className="flex-grow flex items-center justify-center overflow-auto">
                  {flyerData ? (
                    <div id="flyer-template" className="w-full h-full max-h-[500px] overflow-auto">
                      <FlyerTemplate 
                        headline={flyerData.headline}
                        description={flyerData.description}
                        price={formData.price}
                        location={formData.location}
                        features={formData.features.split(',').map(item => item.trim())}
                        theme={flyerData.design_theme}
                        cta={flyerData.cta}
                        propertyType={formData.propertyType}
                      />
                    </div>
                  ) : (
                    <div className="text-center p-8 text-gray-500">
                      <p>Your generated flyer will appear here.</p>
                      <p className="text-sm mt-2">Fill in the details and click "Generate Flyer" to create.</p>
                    </div>
                  )}
                </div>
                
                {flyerData && (
                  <div className="mt-4">
                    <Button 
                      onClick={downloadFlyer} 
                      className="w-full"
                      variant="outline"
                    >
                      Download Flyer as PNG
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MakeFlyers;
