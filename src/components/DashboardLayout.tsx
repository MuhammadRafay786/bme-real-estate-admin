
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, Building, DollarSign, PlusCircle, LogOut, Receipt, Image } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex relative">
      {/* Watermark Background - Create a pattern with multiple logos */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `url('/lovable-uploads/4c634194-92d0-4110-a291-a12664cdc9f4.png')`, 
          backgroundRepeat: 'repeat', 
          backgroundSize: '200px',
          opacity: 0.05
        }}></div>
      </div>
      
      {/* Fixed Sidebar */}
      <div className="bg-bme-green text-white w-64 fixed h-screen p-4 overflow-y-auto z-10">
        <div className="flex items-center justify-center mb-8 mt-4">
          <img 
            src="/lovable-uploads/5203b27f-e93d-4590-b059-57ba21d9ace6.png" 
            alt="BME Logo" 
            className="h-16"
          />
        </div>

        <nav className="space-y-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              cn(
                "flex items-center px-4 py-3 rounded-md transition-colors",
                isActive
                  ? "bg-bme-gold text-bme-dark"
                  : "hover:bg-bme-green/80"
              )
            }
          >
            <Home className="mr-3 h-5 w-5" />
            Dashboard
          </NavLink>
          
          <NavLink
            to="/properties"
            className={({ isActive }) =>
              cn(
                "flex items-center px-4 py-3 rounded-md transition-colors",
                isActive
                  ? "bg-bme-gold text-bme-dark"
                  : "hover:bg-bme-green/80"
              )
            }
          >
            <Building className="mr-3 h-5 w-5" />
            Properties
          </NavLink>
          
          <NavLink
            to="/finance"
            className={({ isActive }) =>
              cn(
                "flex items-center px-4 py-3 rounded-md transition-colors",
                isActive
                  ? "bg-bme-gold text-bme-dark"
                  : "hover:bg-bme-green/80"
              )
            }
          >
            <DollarSign className="mr-3 h-5 w-5" />
            Finance
          </NavLink>
          
          <NavLink
            to="/add-request"
            className={({ isActive }) =>
              cn(
                "flex items-center px-4 py-3 rounded-md transition-colors",
                isActive
                  ? "bg-bme-gold text-bme-dark"
                  : "hover:bg-bme-green/80"
              )
            }
          >
            <PlusCircle className="mr-3 h-5 w-5" />
            Add Request
          </NavLink>
          
          <NavLink
            to="/receipts"
            className={({ isActive }) =>
              cn(
                "flex items-center px-4 py-3 rounded-md transition-colors",
                isActive
                  ? "bg-bme-gold text-bme-dark"
                  : "hover:bg-bme-green/80"
              )
            }
          >
            <Receipt className="mr-3 h-5 w-5" />
            Receipts
          </NavLink>
          
          <NavLink
            to="/make-flyers"
            className={({ isActive }) =>
              cn(
                "flex items-center px-4 py-3 rounded-md transition-colors",
                isActive
                  ? "bg-bme-gold text-bme-dark"
                  : "hover:bg-bme-green/80"
              )
            }
          >
            <Image className="mr-3 h-5 w-5" />
            Make Flyers
          </NavLink>
        </nav>

        <div className="absolute bottom-0 left-0 w-64 p-4 bg-bme-green">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="text-sm font-medium">{user?.email}</p>
              <p className="text-xs opacity-70">Admin</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-white/10"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main content with margin to accommodate fixed sidebar */}
      <div className="flex-1 ml-64 relative z-10">
        <header className="bg-white border-b p-4 sticky top-0 z-10">
          <div className="container mx-auto flex items-center">
            <h1 className="text-2xl font-bold">{title}</h1>
          </div>
        </header>
        <main className="p-4 md:p-6">
          <div className="container mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
