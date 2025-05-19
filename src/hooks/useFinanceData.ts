
import { useState, useEffect } from 'react';
import { FinanceRecord, DailyExpense } from '@/models/types';

export interface DailyChartData { 
  date: string; 
  income: number; 
  expense: number;
}

export interface CategoryChartData {
  name: string;
  income: number;
  expense: number;
}

export function useFinanceData() {
  const [records, setRecords] = useState<FinanceRecord[]>([]);
  const [expenses, setExpenses] = useState<DailyExpense[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedRecords = localStorage.getItem('financeRecords');
    const savedExpenses = localStorage.getItem('dailyExpenses');
    
    if (savedRecords) {
      try {
        const parsedRecords = JSON.parse(savedRecords);
        // Convert string dates back to Date objects
        const formattedRecords = parsedRecords.map((record: any) => ({
          ...record,
          date: new Date(record.date),
          createdAt: record.createdAt ? new Date(record.createdAt) : new Date()
        }));
        setRecords(formattedRecords);
      } catch (error) {
        console.error("Error parsing stored finance records:", error);
      }
    }
    
    if (savedExpenses) {
      try {
        const parsedExpenses = JSON.parse(savedExpenses);
        // Convert string dates back to Date objects
        const formattedExpenses = parsedExpenses.map((expense: any) => ({
          ...expense,
          date: new Date(expense.date)
        }));
        setExpenses(formattedExpenses);
      } catch (error) {
        console.error("Error parsing stored daily expenses:", error);
      }
    }
  }, []);
  
  // Save data to localStorage whenever records or expenses change
  useEffect(() => {
    localStorage.setItem('financeRecords', JSON.stringify(records));
  }, [records]);
  
  useEffect(() => {
    localStorage.setItem('dailyExpenses', JSON.stringify(expenses));
  }, [expenses]);

  // Financial calculations
  const totalIncome = records
    .filter(record => record.type === "INCOME")
    .reduce((sum, record) => sum + record.amount, 0);
    
  const totalExpense = records
    .filter(record => record.type === "EXPENSE")
    .reduce((sum, record) => sum + record.amount, 0) + 
    expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
  const netBalance = totalIncome - totalExpense;

  // Filter records and expenses by selected date if one is picked
  const filteredRecords = selectedDate 
    ? records.filter(record => 
        record.date.toDateString() === selectedDate.toDateString()
      )
    : records;

  const filteredExpenses = selectedDate
    ? expenses.filter(expense => 
        expense.date.toDateString() === selectedDate.toDateString()
      )
    : expenses;

  // Process data for charts
  const getDailyData = (): DailyChartData[] => {
    const dailyData: { [key: string]: { date: string; income: number; expense: number } } = {};

    records.forEach((record) => {
      const dateStr = record.date.toLocaleDateString();
      
      if (!dailyData[dateStr]) {
        dailyData[dateStr] = { date: dateStr, income: 0, expense: 0 };
      }
      
      if (record.type === "INCOME") {
        dailyData[dateStr].income += record.amount;
      } else {
        dailyData[dateStr].expense += record.amount;
      }
    });

    expenses.forEach((expense) => {
      const dateStr = expense.date.toLocaleDateString();
      
      if (!dailyData[dateStr]) {
        dailyData[dateStr] = { date: dateStr, income: 0, expense: 0 };
      }
      
      dailyData[dateStr].expense += expense.amount;
    });

    return Object.values(dailyData);
  };

  const getCategoryData = (): CategoryChartData[] => {
    const categoryData: { [key: string]: { name: string; income: number; expense: number } } = {
      ADVANCE: { name: "Advance", income: 0, expense: 0 },
      COMMISSION: { name: "Commission", income: 0, expense: 0 },
      MARKETING: { name: "Marketing", income: 0, expense: 0 },
      OTHER: { name: "Other", income: 0, expense: 0 },
      OFFICE: { name: "Office", income: 0, expense: 0 },
      TRANSPORT: { name: "Transport", income: 0, expense: 0 },
    };

    records.forEach((record) => {
      if (record.type === "INCOME") {
        categoryData[record.category].income += record.amount;
      } else {
        categoryData[record.category].expense += record.amount;
      }
    });

    expenses.forEach((expense) => {
      if (categoryData[expense.category]) {
        categoryData[expense.category].expense += expense.amount;
      } else {
        categoryData.OTHER.expense += expense.amount;
      }
    });

    return Object.values(categoryData);
  };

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
    dailyData: getDailyData(),
    categoryData: getCategoryData(),
  };
}
