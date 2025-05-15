
import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { FinanceRecord } from "@/models/types";

// Sample data for demonstration
const sampleRecords: FinanceRecord[] = [
  {
    id: 1,
    date: new Date("2024-05-01"),
    amount: 10000,
    type: "INCOME",
    description: "Advance payment from Muhammad Ali",
    category: "ADVANCE",
  },
  {
    id: 2,
    date: new Date("2024-05-03"),
    amount: 50000,
    type: "INCOME",
    description: "Advance payment from Fatima Khan",
    category: "ADVANCE",
  },
  {
    id: 3,
    date: new Date("2024-05-05"),
    amount: 7500,
    type: "INCOME",
    description: "Commission from property sale",
    category: "COMMISSION",
  },
  {
    id: 4,
    date: new Date("2024-05-07"),
    amount: 5000,
    type: "EXPENSE",
    description: "Office supplies",
    category: "OTHER",
  },
  {
    id: 5,
    date: new Date("2024-05-10"),
    amount: 3000,
    type: "EXPENSE",
    description: "Marketing materials",
    category: "MARKETING",
  },
  {
    id: 6,
    date: new Date("2024-05-12"),
    amount: 15000,
    type: "INCOME",
    description: "Advance payment from Zainab Bibi",
    category: "ADVANCE",
  },
  {
    id: 7,
    date: new Date("2024-05-15"),
    amount: 12000,
    type: "INCOME",
    description: "Commission from rental",
    category: "COMMISSION",
  },
];

// Process data for charts
const getDailyData = (records: FinanceRecord[]) => {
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

  return Object.values(dailyData);
};

const getCategoryData = (records: FinanceRecord[]) => {
  const categoryData: { [key: string]: { name: string; income: number; expense: number } } = {
    ADVANCE: { name: "Advance", income: 0, expense: 0 },
    COMMISSION: { name: "Commission", income: 0, expense: 0 },
    MARKETING: { name: "Marketing", income: 0, expense: 0 },
    OTHER: { name: "Other", income: 0, expense: 0 },
  };

  records.forEach((record) => {
    if (record.type === "INCOME") {
      categoryData[record.category].income += record.amount;
    } else {
      categoryData[record.category].expense += record.amount;
    }
  });

  return Object.values(categoryData);
};

const Finance = () => {
  const [records, setRecords] = useState<FinanceRecord[]>(sampleRecords);
  
  const totalIncome = records
    .filter(record => record.type === "INCOME")
    .reduce((sum, record) => sum + record.amount, 0);
    
  const totalExpense = records
    .filter(record => record.type === "EXPENSE")
    .reduce((sum, record) => sum + record.amount, 0);
    
  const netBalance = totalIncome - totalExpense;
  
  const dailyData = getDailyData(records);
  const categoryData = getCategoryData(records);

  return (
    <DashboardLayout title="Finance Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${totalIncome.toLocaleString()}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Expense
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              ${totalExpense.toLocaleString()}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Net Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${netBalance.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="daily" className="space-y-8">
        <TabsList>
          <TabsTrigger value="daily">Daily Summary</TabsTrigger>
          <TabsTrigger value="category">By Category</TabsTrigger>
        </TabsList>
        
        <TabsContent value="daily" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Income & Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="income" 
                      stroke="#10b981" 
                      name="Income" 
                      activeDot={{ r: 8 }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="expense" 
                      stroke="#ef4444" 
                      name="Expense" 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="category" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Summary by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="income" fill="#10b981" name="Income" />
                    <Bar dataKey="expense" fill="#ef4444" name="Expense" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Description</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-right">Amount</th>
                <th className="px-4 py-2 text-left">Type</th>
              </tr>
            </thead>
            <tbody>
              {records.slice().reverse().map((record) => (
                <tr key={record.id} className="border-b">
                  <td className="px-4 py-2">{record.date.toLocaleDateString()}</td>
                  <td className="px-4 py-2">{record.description}</td>
                  <td className="px-4 py-2">{record.category}</td>
                  <td className={`px-4 py-2 text-right font-medium ${record.type === "INCOME" ? "text-green-600" : "text-red-600"}`}>
                    ${record.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      record.type === "INCOME" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}>
                      {record.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Finance;
