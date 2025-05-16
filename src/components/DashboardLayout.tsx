
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, Building, DollarSign, PlusCircle, LogOut, Receipt } from "lucide-react";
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
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="bg-bme-green text-white w-full md:w-64 md:min-h-screen p-4">
        <div className="flex items-center justify-center md:justify-start mb-8 mt-4">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-2xl font-bold text-bme-gold">BME</h2>
            <p className="text-xs">REAL ESTATE & MARKETING</p>
          </div>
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
        </nav>

        <div className="absolute bottom-0 left-0 w-full md:w-64 p-4">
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

      {/* Main content */}
      <div className="flex-1 overflow-hidden">
        <header className="bg-white border-b p-4 sticky top-0 z-10">
          <div className="container mx-auto">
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
