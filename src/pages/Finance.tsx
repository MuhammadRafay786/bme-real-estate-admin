import React, { useState, useEffect } from "react";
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
import { FinanceRecord, DailyExpense } from "@/models/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const Finance = () => {
  const [records, setRecords] = useState<FinanceRecord[]>([]);
  const [expenses, setExpenses] = useState<DailyExpense[]>([]);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // New expense form state
  const [newExpense, setNewExpense] = useState<Partial<DailyExpense>>({
    date: selectedDate,
    amount: 0,
    description: "",
    category: "OTHER"
  });

  // New income form state
  const [newIncome, setNewIncome] = useState<Partial<FinanceRecord>>({
    date: selectedDate,
    amount: 0,
    description: "",
    type: "INCOME",
    category: "OTHER"
  });
  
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
  
  // Update form date when selected date changes
  useEffect(() => {
    setNewExpense(prev => ({ ...prev, date: selectedDate }));
    setNewIncome(prev => ({ ...prev, date: selectedDate }));
  }, [selectedDate]);
  
  const totalIncome = records
    .filter(record => record.type === "INCOME")
    .reduce((sum, record) => sum + record.amount, 0);
    
  const totalExpense = records
    .filter(record => record.type === "EXPENSE")
    .reduce((sum, record) => sum + record.amount, 0) + 
    expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
  const netBalance = totalIncome - totalExpense;
  
  // Process data for charts based on actual data
  const getDailyData = () => {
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

  const getCategoryData = () => {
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
    
    // Reset form
    setNewExpense({
      date: selectedDate,
      amount: 0,
      description: "",
      category: "OTHER"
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
      category: newIncome.category as "ADVANCE" | "COMMISSION" | "MARKETING" | "OTHER",
      paymentMethod: "CASH", // Adding the missing property
      createdAt: new Date() // Adding the missing property
    };
    
    setRecords([...records, incomeToAdd]);
    setIsAddIncomeOpen(false);
    toast.success("Income added successfully");
    
    // Reset form
    setNewIncome({
      date: selectedDate,
      amount: 0,
      description: "",
      type: "INCOME",
      category: "OTHER"
    });
  };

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

  const dailyData = getDailyData();
  const categoryData = getCategoryData();

  return (
    <DashboardLayout title="Finance Dashboard">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold mb-2 sm:mb-0">Financial Records</h2>
        <div className="flex gap-3">
          <Dialog open={isAddIncomeOpen} onOpenChange={setIsAddIncomeOpen}>
            <DialogTrigger asChild>
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="mr-1 h-4 w-4" /> Add Income
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Income</DialogTitle>
                <DialogDescription>
                  Record a new income transaction
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="income-amount" className="text-right">
                    Amount
                  </Label>
                  <Input
                    id="income-amount"
                    type="number"
                    value={newIncome.amount || ""}
                    onChange={(e) => setNewIncome({...newIncome, amount: parseFloat(e.target.value)})}
                    className="col-span-3"
                    placeholder="Enter amount"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="income-date" className="text-right">
                    Date
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="col-span-3 justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {newIncome.date ? format(newIncome.date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={newIncome.date}
                        onSelect={(date) => setNewIncome({...newIncome, date})}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="income-category" className="text-right">
                    Category
                  </Label>
                  <Select 
                    value={newIncome.category}
                    onValueChange={(value) => setNewIncome({...newIncome, category: value as any})}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ADVANCE">Advance</SelectItem>
                      <SelectItem value="COMMISSION">Commission</SelectItem>
                      <SelectItem value="OTHER">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="income-description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="income-description"
                    value={newIncome.description || ""}
                    onChange={(e) => setNewIncome({...newIncome, description: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter description"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddIncomeOpen(false)}>Cancel</Button>
                <Button onClick={handleAddIncome} className="bg-green-600 hover:bg-green-700">Add Income</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddExpenseOpen} onOpenChange={setIsAddExpenseOpen}>
            <DialogTrigger asChild>
              <Button className="bg-red-600 hover:bg-red-700">
                <Plus className="mr-1 h-4 w-4" /> Add Expense
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Daily Expense</DialogTitle>
                <DialogDescription>
                  Record a new daily expense
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="expense-amount" className="text-right">
                    Amount
                  </Label>
                  <Input
                    id="expense-amount"
                    type="number"
                    value={newExpense.amount || ""}
                    onChange={(e) => setNewExpense({...newExpense, amount: parseFloat(e.target.value)})}
                    className="col-span-3"
                    placeholder="Enter amount"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="expense-date" className="text-right">
                    Date
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="col-span-3 justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {newExpense.date ? format(newExpense.date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={newExpense.date}
                        onSelect={(date) => setNewExpense({...newExpense, date})}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="expense-category" className="text-right">
                    Category
                  </Label>
                  <Select 
                    value={newExpense.category}
                    onValueChange={(value) => setNewExpense({...newExpense, category: value as any})}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="OFFICE">Office</SelectItem>
                      <SelectItem value="MARKETING">Marketing</SelectItem>
                      <SelectItem value="TRANSPORT">Transport</SelectItem>
                      <SelectItem value="OTHER">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="expense-description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="expense-description"
                    value={newExpense.description || ""}
                    onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter description"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddExpenseOpen(false)}>Cancel</Button>
                <Button onClick={handleAddExpense} className="bg-red-600 hover:bg-red-700">Add Expense</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      {/* Date Filter */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Filter by Date</h3>
              <p className="text-sm text-gray-500">Select a date to filter records</p>
            </div>
            <div className="flex gap-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant={"outline"} className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {selectedDate && (
                <Button variant="outline" onClick={() => setSelectedDate(undefined)}>
                  Clear Filter
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ₨{totalIncome.toLocaleString()}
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
              ₨{totalExpense.toLocaleString()}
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
              ₨{netBalance.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="daily" className="space-y-8">
        <TabsList>
          <TabsTrigger value="daily">Daily Summary</TabsTrigger>
          <TabsTrigger value="category">By Category</TabsTrigger>
          <TabsTrigger value="expenses">Daily Expenses</TabsTrigger>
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

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-4 py-2 text-left">Date</th>
                      <th className="px-4 py-2 text-left">Description</th>
                      <th className="px-4 py-2 text-left">Category</th>
                      <th className="px-4 py-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExpenses.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-4 text-center text-gray-500">
                          No daily expenses recorded. Click "Add Expense" to add one.
                        </td>
                      </tr>
                    ) : (
                      filteredExpenses.map((expense) => (
                        <tr key={expense.id} className="border-b">
                          <td className="px-4 py-2">{expense.date.toLocaleDateString()}</td>
                          <td className="px-4 py-2">{expense.description}</td>
                          <td className="px-4 py-2">{expense.category}</td>
                          <td className="px-4 py-2 text-right font-medium text-red-600">
                            ₨{expense.amount.toLocaleString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Income Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Description</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.filter(r => r.type === "INCOME").length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-4 text-center text-gray-500">
                    No income transactions recorded. Click "Add Income" to add one.
                  </td>
                </tr>
              ) : (
                filteredRecords.filter(r => r.type === "INCOME").map((record) => (
                  <tr key={record.id} className="border-b">
                    <td className="px-4 py-2">{record.date.toLocaleDateString()}</td>
                    <td className="px-4 py-2">{record.description}</td>
                    <td className="px-4 py-2">{record.category}</td>
                    <td className="px-4 py-2 text-right font-medium text-green-600">
                      ₨{record.amount.toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Finance;
