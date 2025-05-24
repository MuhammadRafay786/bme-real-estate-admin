
import { useState, useEffect } from "react";
import { addDays, startOfDay, endOfDay, format } from "date-fns";
import { FinanceRecord, DailyExpense } from "@/models/types";
import { DailyChartDataType, CategoryChartDataType } from "@/components/finance/ChartsTab";

// Sample finance records for demonstration
const sampleRecords: FinanceRecord[] = [
  {
    id: "1",
    date: new Date(),
    amount: 25000,
    description: "Commission from property sale",
    type: "income", // Changed to lowercase
    category: "COMMISSION",
  },
  {
    id: "2",
    date: new Date(),
    amount: 5000,
    description: "Office rent",
    type: "expense", // Changed to lowercase
    category: "OFFICE",
  },
  {
    id: "3",
    date: addDays(new Date(), -1),
    amount: 10000,
    description: "Advance payment",
    type: "income", // Changed to lowercase
    category: "ADVANCE",
  },
  {
    id: "4",
    date: addDays(new Date(), -2),
    amount: 2000,
    description: "Marketing expenses",
    type: "expense", // Changed to lowercase
    category: "MARKETING",
  },
];

// Sample daily expenses
const sampleExpenses: DailyExpense[] = [
  {
    id: "1",
    date: new Date(),
    amount: 500,
    description: "Coffee and snacks",
    category: "OFFICE",
    paymentMethod: "CASH",
  },
  {
    id: "2",
    date: new Date(),
    amount: 1200,
    description: "Fuel",
    category: "TRANSPORT",
    paymentMethod: "CASH",
  },
  {
    id: "3",
    date: addDays(new Date(), -1),
    amount: 300,
    description: "Office supplies",
    category: "OFFICE",
    paymentMethod: "CASH",
  },
];

export const useFinanceData = () => {
  const [records, setRecords] = useState<FinanceRecord[]>(sampleRecords);
  const [expenses, setExpenses] = useState<DailyExpense[]>(sampleExpenses);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  // Filter records and expenses based on the selected date
  const filteredRecords = records.filter(record => 
    record.date >= startOfDay(selectedDate) && 
    record.date <= endOfDay(selectedDate)
  );
  
  const filteredExpenses = expenses.filter(expense => 
    expense.date >= startOfDay(selectedDate) && 
    expense.date <= endOfDay(selectedDate)
  );
  
  // Calculate totals
  const totalIncome = filteredRecords
    .filter(record => record.type === "income") // Changed to lowercase
    .reduce((sum, record) => sum + record.amount, 0);
  
  const totalExpense = filteredRecords
    .filter(record => record.type === "expense") // Changed to lowercase
    .reduce((sum, record) => sum + record.amount, 0) +
    filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const netBalance = totalIncome - totalExpense;
  
  // Prepare data for charts
  const [dailyData, setDailyData] = useState<DailyChartDataType[]>([]);
  const [categoryData, setCategoryData] = useState<CategoryChartDataType[]>([]);
  
  useEffect(() => {
    // Generate daily chart data for the past week
    const dailyChartData: DailyChartDataType[] = [];
    for (let i = -6; i <= 0; i++) {
      const day = addDays(new Date(), i);
      const dayStart = startOfDay(day);
      const dayEnd = endOfDay(day);
      
      const dayIncome = records
        .filter(r => r.date >= dayStart && r.date <= dayEnd && r.type === "income") // Changed to lowercase
        .reduce((sum, r) => sum + r.amount, 0);
      
      const recordExpense = records
        .filter(r => r.date >= dayStart && r.date <= dayEnd && r.type === "expense") // Changed to lowercase
        .reduce((sum, r) => sum + r.amount, 0);
      
      const dailyExpense = expenses
        .filter(e => e.date >= dayStart && e.date <= dayEnd)
        .reduce((sum, e) => sum + e.amount, 0);
      
      const totalDayExpense = recordExpense + dailyExpense;
      
      dailyChartData.push({
        name: format(day, "EEE"),
        income: dayIncome,
        expense: totalDayExpense,
        balance: dayIncome - totalDayExpense,
      });
    }
    setDailyData(dailyChartData);
    
    // Generate category data
    const incomeCategories = records
      .filter(r => r.type === "income") // Changed to lowercase
      .reduce((acc: Record<string, number>, record) => {
        const category = record.category;
        acc[category] = (acc[category] || 0) + record.amount;
        return acc;
      }, {});
    
    const expenseCategories = records
      .filter(r => r.type === "expense") // Changed to lowercase
      .reduce((acc: Record<string, number>, record) => {
        const category = record.category;
        acc[category] = (acc[category] || 0) + record.amount;
        return acc;
      }, {});
    
    // Add daily expenses to expense categories
    expenses.forEach(expense => {
      const category = expense.category;
      expenseCategories[category] = (expenseCategories[category] || 0) + expense.amount;
    });
    
    const incomeCategoryData = Object.entries(incomeCategories).map(([name, value]) => ({
      name: `Income: ${name}`,
      value,
    }));
    
    const expenseCategoryData = Object.entries(expenseCategories).map(([name, value]) => ({
      name: `Expense: ${name}`,
      value,
    }));
    
    setCategoryData([...incomeCategoryData, ...expenseCategoryData]);
  }, [records, expenses]);
  
  return {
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
  };
};
