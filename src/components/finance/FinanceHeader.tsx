
import React from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface FinanceHeaderProps {
  onAddIncome: () => void;
  onAddExpense: () => void;
}

const FinanceHeader: React.FC<FinanceHeaderProps> = ({ onAddIncome, onAddExpense }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
      <h2 className="text-2xl font-bold mb-2 sm:mb-0 text-gray-800">مالی ریکارڈ (Financial Records)</h2>
      <div className="flex gap-3">
        <Button className="bg-green-600 hover:bg-green-700" onClick={onAddIncome}>
          <Plus className="mr-1 h-4 w-4" /> آمدن شامل کریں
        </Button>
        <Button className="bg-red-600 hover:bg-red-700" onClick={onAddExpense}>
          <Plus className="mr-1 h-4 w-4" /> خرچ شامل کریں
        </Button>
      </div>
    </div>
  );
};

export default FinanceHeader;
