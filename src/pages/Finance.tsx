import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardLayout from "@/components/DashboardLayout";
import { FinanceRecord, DailyExpense } from "@/models/types";
import { useFinanceData } from "@/hooks/useFinanceData";

// Component imports
import FinanceHeader from "@/components/finance/FinanceHeader";
import DateFilter from "@/components/finance/DateFilter";
import FinanceCards from "@/components/finance/FinanceCards";
import ChartsTab from "@/components/finance/ChartsTab";
import ExpenseTable from "@/components/finance/ExpenseTable";
import IncomeTable from "@/components/finance/IncomeTable";
import AddIncomeDialog from "@/components/finance/AddIncomeDialog";
import AddExpenseDialog from "@/components/finance/AddExpenseDialog";

const Finance = () => {
  const {
    records,
    setRecords,
    expenses,
    setExpenses,
    selectedDate,
    setSelectedDate,
    totalIncome,
    totalExpense,
    netBalance,
    filteredRecords,
    filteredExpenses,
    dailyData,
    categoryData,
  } = useFinanceData();

  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);

  // New expense form state with proper typing
  const [newExpense, setNewExpense] = useState<Partial<DailyExpense>>({
    date: selectedDate,
    amount: 0,
    description: "",
    category: "OTHER" as "OFFICE" | "MARKETING" | "TRANSPORT" | "OTHER"
  });

  // New income form state with proper typing
  const [newIncome, setNewIncome] = useState<Partial<FinanceRecord>>({
    date: selectedDate,
    amount: 0,
    description: "",
    type: "INCOME",
    category: "OTHER" as "ADVANCE" | "COMMISSION" | "MARKETING" | "OTHER" | "OFFICE" | "TRANSPORT"
  });
  
  // Update form date when selected date changes
  useEffect(() => {
    setNewExpense(prev => ({ ...prev, date: selectedDate }));
    setNewIncome(prev => ({ ...prev, date: selectedDate }));
  }, [selectedDate]);

  const handleAddExpense = () => {
    if (!newExpense.amount || !newExpense.description) {
      toast.error("Please fill out all required fields");
      return;
    }

    const expenseToAdd: DailyExpense = {
      id: expenses.length ? Math.max(...expenses.map(e => e.id)) + 1 : 1,
      date: newExpense.date || new Date(),
      amount: Number(newExpense.amount),
      description: newExpense.description || "",
      category: newExpense.category as "OFFICE" | "MARKETING" | "TRANSPORT" | "OTHER",
    };
    
    setExpenses([...expenses, expenseToAdd]);
    setIsAddExpenseOpen(false);
    toast.success("Expense added successfully");
    
    // Reset form with proper typing
    setNewExpense({
      date: selectedDate,
      amount: 0,
      description: "",
      category: "OTHER" as "OFFICE" | "MARKETING" | "TRANSPORT" | "OTHER"
    });
  };

  const handleAddIncome = () => {
    if (!newIncome.amount || !newIncome.description) {
      toast.error("Please fill out all required fields");
      return;
    }

    const incomeToAdd: FinanceRecord = {
      id: records.length ? Math.max(...records.map(r => r.id)) + 1 : 1,
      date: newIncome.date || new Date(),
      amount: Number(newIncome.amount),
      description: newIncome.description || "",
      type: "INCOME",
      category: newIncome.category as "ADVANCE" | "COMMISSION" | "MARKETING" | "OTHER" | "OFFICE" | "TRANSPORT",
      paymentMethod: "CASH",
      createdAt: new Date()
    };
    
    setRecords([...records, incomeToAdd]);
    setIsAddIncomeOpen(false);
    toast.success("Income added successfully");
    
    // Reset form with proper typing
    setNewIncome({
      date: selectedDate,
      amount: 0,
      description: "",
      type: "INCOME",
      category: "OTHER" as "ADVANCE" | "COMMISSION" | "MARKETING" | "OTHER" | "OFFICE" | "TRANSPORT"
    });
  };

  return (
    <DashboardLayout title="Finance Dashboard">
      <FinanceHeader 
        onAddIncome={() => setIsAddIncomeOpen(true)} 
        onAddExpense={() => setIsAddExpenseOpen(true)} 
      />
      
      <DateFilter 
        selectedDate={selectedDate} 
        onSelectDate={setSelectedDate} 
      />

      <FinanceCards 
        totalIncome={totalIncome} 
        totalExpense={totalExpense} 
        netBalance={netBalance} 
      />
      
      <Tabs defaultValue="daily" className="space-y-8">
        <TabsList>
          <TabsTrigger value="daily">Daily Summary</TabsTrigger>
          <TabsTrigger value="category">By Category</TabsTrigger>
          <TabsTrigger value="expenses">Daily Expenses</TabsTrigger>
        </TabsList>
        
        <TabsContent value="daily" className="space-y-4">
          <ChartsTab 
            activeValue="daily" 
            dailyData={dailyData} 
            categoryData={categoryData} 
          />
        </TabsContent>
        
        <TabsContent value="category" className="space-y-4">
          <ChartsTab 
            activeValue="category" 
            dailyData={dailyData} 
            categoryData={categoryData} 
          />
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <ExpenseTable expenses={filteredExpenses} />
        </TabsContent>
      </Tabs>
      
      <IncomeTable records={filteredRecords} />
      
      <AddIncomeDialog
        isOpen={isAddIncomeOpen}
        onOpenChange={setIsAddIncomeOpen}
        formData={newIncome as any}
        onFormChange={data => setNewIncome({...newIncome, ...data})}
        onSubmit={handleAddIncome}
      />

      <AddExpenseDialog
        isOpen={isAddExpenseOpen}
        onOpenChange={setIsAddExpenseOpen}
        formData={newExpense as any}
        onFormChange={data => setNewExpense({...newExpense, ...data})}
        onSubmit={handleAddExpense}
      />
    </DashboardLayout>
  );
};

export default Finance;
