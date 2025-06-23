
import React, { useState } from "react";
import { FinanceRecord } from "@/models/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Save, X, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface EditableIncomeTableProps {
  records: FinanceRecord[];
  onUpdate: (id: string, updatedRecord: Partial<FinanceRecord>) => void;
  onDelete: (id: string) => void;
}

const EditableIncomeTable: React.FC<EditableIncomeTableProps> = ({ 
  records, 
  onUpdate, 
  onDelete 
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<FinanceRecord>>({});

  const incomeRecords = records.filter(r => r.type === "income");

  const startEdit = (record: FinanceRecord) => {
    setEditingId(record.id);
    setEditForm({
      amount: record.amount,
      description: record.description,
      category: record.category,
    });
  };

  const saveEdit = () => {
    if (editingId && editForm.amount && editForm.description) {
      onUpdate(editingId, editForm);
      setEditingId(null);
      setEditForm({});
      toast.success("Income record updated successfully");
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
    toast.success("Income record deleted");
  };

  return (
    <div className="bg-white rounded-lg border">
      <div className="p-4 border-b bg-green-50">
        <h3 className="text-lg font-semibold text-green-800">آمدن (Income)</h3>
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
            {incomeRecords.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  ابھی تک کوئی آمدن ریکارڈ نہیں ہے
                </td>
              </tr>
            ) : (
              incomeRecords.map((record) => (
                <tr key={record.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{record.date.toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    {editingId === record.id ? (
                      <Input
                        value={editForm.description || ''}
                        onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                        className="w-full"
                      />
                    ) : (
                      record.description
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === record.id ? (
                      <Input
                        value={editForm.category || ''}
                        onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                        className="w-full"
                      />
                    ) : (
                      record.category
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {editingId === record.id ? (
                      <Input
                        type="number"
                        value={editForm.amount || ''}
                        onChange={(e) => setEditForm({...editForm, amount: parseFloat(e.target.value)})}
                        className="w-full text-right"
                      />
                    ) : (
                      <span className="font-medium text-green-600">
                        ₨{record.amount.toLocaleString()}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      {editingId === record.id ? (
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
                          <Button size="sm" variant="outline" onClick={() => startEdit(record)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleDelete(record.id)} className="text-red-600 hover:text-red-700">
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

export default EditableIncomeTable;
