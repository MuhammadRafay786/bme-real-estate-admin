
import React from "react";

interface FlyerTemplateProps {
  headline: string;
  description: string;
  price: string;
  location: string;
  features: string[];
  theme: string;
  cta: string;
  propertyType: "RENT" | "PURCHASE";
}

export const FlyerTemplate: React.FC<FlyerTemplateProps> = ({
  headline,
  description,
  price,
  location,
  features,
  theme,
  cta,
  propertyType
}) => {
  const getThemeColors = (themeName: string) => {
    const themes = {
      "blue-green": {
        primary: "#0369a1", // Tailwind sky-700
        secondary: "#10b981", // Tailwind emerald-500
        accent: "#f0fdfa", // Tailwind teal-50
        text: "#0f172a", // Tailwind slate-900
        light: "#f8fafc", // Tailwind slate-50
      },
      "brown-gold": {
        primary: "#854d0e", // Tailwind amber-800
        secondary: "#d97706", // Tailwind amber-600
        accent: "#fffbeb", // Tailwind amber-50
        text: "#1e293b", // Tailwind slate-800
        light: "#fef3c7", // Tailwind amber-100
      },
      "purple-gray": {
        primary: "#7e22ce", // Tailwind purple-700
        secondary: "#64748b", // Tailwind slate-500
        accent: "#f5f3ff", // Tailwind violet-50
        text: "#1e293b", // Tailwind slate-800
        light: "#f8fafc", // Tailwind slate-50
      },
      "red-gold": {
        primary: "#b91c1c", // Tailwind red-700
        secondary: "#d97706", // Tailwind amber-600
        accent: "#fef2f2", // Tailwind red-50
        text: "#1e293b", // Tailwind slate-800
        light: "#fef3c7", // Tailwind amber-100
      },
    };
    
    return themes[themeName as keyof typeof themes] || themes["blue-green"];
  };
  
  const colors = getThemeColors(theme);
  
  // Format price for display
  const formatPrice = (price: string) => {
    const numericPrice = price.replace(/[^0-9]/g, '');
    if (numericPrice) {
      return Number(numericPrice).toLocaleString('en-PK');
    }
    return price;
  };

  return (
    <div 
      className="w-full h-full rounded-lg overflow-hidden shadow-lg"
      style={{
        backgroundColor: colors.light,
        color: colors.text,
        position: "relative"
      }}
    >
      {/* Enhanced Watermark Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `url('/lovable-uploads/4c634194-92d0-4110-a291-a12664cdc9f4.png')`, 
          backgroundRepeat: 'repeat', 
          backgroundSize: '100px',
          opacity: 0.08
        }}></div>
      </div>
      
      {/* Diagonal pattern overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0" style={{
          background: `repeating-linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.01),
            rgba(0, 0, 0, 0.01) 10px,
            rgba(0, 0, 0, 0.02) 10px,
            rgba(0, 0, 0, 0.02) 20px
          )`
        }}></div>
      </div>
      
      {/* Large center logo watermark */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
        <img 
          src="/lovable-uploads/5203b27f-e93d-4590-b059-57ba21d9ace6.png" 
          alt="BME Logo" 
          className="h-64 opacity-[0.04] rotate-12"
        />
      </div>
      
      {/* Header */}
      <div 
        className="p-6 text-white relative" 
        style={{ backgroundColor: colors.primary }}
      >
        <div className="flex justify-between items-center">
          <img 
            src="/lovable-uploads/5203b27f-e93d-4590-b059-57ba21d9ace6.png" 
            alt="BME Logo" 
            className="h-16"
          />
          <div className="text-right">
            <div 
              className="px-4 py-2 rounded font-bold" 
              style={{ backgroundColor: colors.secondary }}
            >
              {propertyType === "RENT" ? "FOR RENT" : "FOR SALE"}
            </div>
          </div>
        </div>
        
        <h1 className="text-2xl md:text-3xl font-bold mt-4">{headline}</h1>
      </div>
      
      {/* Image Section (Placeholder) */}
      <div 
        className="h-56 md:h-72 relative flex items-center justify-center overflow-hidden"
        style={{ 
          backgroundColor: colors.accent,
        }}
      >
        <img 
          src="/placeholder.svg" 
          alt="Property" 
          className="opacity-30 max-h-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-gray-400 text-center">
            Property image would appear here
            <br />
            <span className="text-sm">(Upload an image for your flyer)</span>
          </p>
        </div>
      </div>
      
      {/* Details */}
      <div className="p-6 relative z-10">
        {/* Price */}
        <div 
          className="text-2xl font-bold p-3 inline-block mb-4 text-white rounded-md shadow-sm"
          style={{ backgroundColor: colors.primary }}
        >
          ₨ {formatPrice(price)}
          <span className="text-sm ml-2">
            {propertyType === "RENT" ? "/ month" : ""}
          </span>
        </div>
        
        {/* Location */}
        <div className="mb-4 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" style={{ color: colors.secondary }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span className="font-medium">{location}</span>
        </div>
        
        {/* Description */}
        <p className="mb-6">{description}</p>
        
        {/* Features */}
        {features.length > 0 && features[0] !== "" && (
          <div className="mb-6">
            <h3 className="font-bold mb-2" style={{ color: colors.primary }}>Key Features</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" style={{ color: colors.secondary }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 11 12 14 22 4"></polyline>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Call to Action */}
        <div 
          className="py-3 px-4 text-center text-white font-bold rounded-md cursor-pointer"
          style={{ backgroundColor: colors.secondary }}
        >
          {cta}
        </div>
      </div>
      
      {/* Footer */}
      <div 
        className="p-4 text-white text-center text-sm relative"
        style={{ backgroundColor: colors.primary }}
      >
        <div>
          <p>BISMILLAH BME REAL ESTATE & MARKETING</p>
          <p className="text-xs opacity-80">STREET # 20, ALLAHBAKSH GOTH, AHSANABAD, SECTOR 10, KARACHI</p>
          <p className="mt-2 font-medium">MUHAMMAD ADNAN | 03002729083 | 03343543510</p>
        </div>
      </div>
    </div>
  );
};
