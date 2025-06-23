
import React, { useState } from "react";
import { DailyExpense } from "@/models/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Save, X, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface EditableExpenseTableProps {
  expenses: DailyExpense[];
  onUpdate: (id: string, updatedExpense: Partial<DailyExpense>) => void;
  onDelete: (id: string) => void;
}

const EditableExpenseTable: React.FC<EditableExpenseTableProps> = ({ 
  expenses, 
  onUpdate, 
  onDelete 
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<DailyExpense>>({});

  const startEdit = (expense: DailyExpense) => {
    setEditingId(expense.id);
    setEditForm({
      amount: expense.amount,
      description: expense.description,
      category: expense.category,
    });
  };

  const saveEdit = () => {
    if (editingId && editForm.amount && editForm.description) {
      onUpdate(editingId, editForm);
      setEditingId(null);
      setEditForm({});
      toast.success("Expense record updated successfully");
    } else {
      toast.error("Please fill all required fields");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id: string) => {
    onDelete(id);
    toast.success("Expense record deleted");
  };

  return (
    <div className="bg-white rounded-lg border">
      <div className="p-4 border-b bg-red-50">
        <h3 className="text-lg font-semibold text-red-800">خرچ (Expenses)</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">تاریخ</th>
              <th className="px-4 py-3 text-left text-sm font-medium">تفصیل</th>
              <th className="px-4 py-3 text-left text-sm font-medium">کیٹیگری</th>
              <th className="px-4 py-3 text-right text-sm font-medium">رقم</th>
              <th className="px-4 py-3 text-center text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  ابھی تک کوئی خرچ ریکارڈ نہیں ہے
                </td>
              </tr>
            ) : (
              expenses.map((expense) => (
                <tr key={expense.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{expense.date.toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    {editingId === expense.id ? (
                      <Input
                        value={editForm.description || ''}
                        onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                        className="w-full"
                      />
                    ) : (
                      expense.description
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === expense.id ? (
                      <Input
                        value={editForm.category || ''}
                        onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                        className="w-full"
                      />
                    ) : (
                      expense.category
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {editingId === expense.id ? (
                      <Input
                        type="number"
                        value={editForm.amount || ''}
                        onChange={(e) => setEditForm({...editForm, amount: parseFloat(e.target.value)})}
                        className="w-full text-right"
                      />
                    ) : (
                      <span className="font-medium text-red-600">
                        ₨{expense.amount.toLocaleString()}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      {editingId === expense.id ? (
                        <>
                          <Button size="sm" onClick={saveEdit} className="bg-green-600 hover:bg-green-700">
                            <Save className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={cancelEdit}>
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button size="sm" variant="outline" onClick={() => startEdit(expense)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleDelete(expense.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EditableExpenseTable;
