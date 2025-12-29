"use client";

import { useState } from "react";
import { CashEntry } from "@/types/cash";

interface CashTableProps {
  entries: CashEntry[];
  onEdit: (sNo: number, date: string, particulars: string, transactionType: "Cash In" | "Cash Out", amount: number) => void;
  onDelete: (sNo: number) => void;
  editingId: number | null;
  onEditingIdChange: (id: number | null) => void;
}

export default function CashTable({ 
  entries, 
  onEdit, 
  onDelete, 
  editingId, 
  onEditingIdChange 
}: CashTableProps) {
  const [editData, setEditData] = useState<Partial<CashEntry>>({});

  if (entries.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No entries yet. Add your first transaction above.
      </div>
    );
  }

  const startEdit = (entry: CashEntry) => {
    setEditData(entry);
    onEditingIdChange(entry.sNo);
  };

  const saveEdit = (sNo: number) => {
    onEdit(
      sNo,
      editData.date || "",
      editData.particulars || "",
      editData.transactionType || "Cash In",
      editData.amount || 0
    );
  };

  const cancelEdit = () => {
    setEditData({});
    onEditingIdChange(null);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-cyan-600 text-white">
            <th className="border border-gray-300 px-4 py-3 text-center font-bold">S No</th>
            <th className="border border-gray-300 px-4 py-3 text-center font-bold">Date</th>
            <th className="border border-gray-300 px-4 py-3 text-center font-bold">Particulars</th>
            <th className="border border-gray-300 px-4 py-3 text-center font-bold">Transaction Type</th>
            <th className="border border-gray-300 px-4 py-3 text-center font-bold">Amount</th>
            <th className="border border-gray-300 px-4 py-3 text-center font-bold">Balance</th>
            <th className="border border-gray-300 px-4 py-3 text-center font-bold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.sNo} className="hover:bg-gray-50">
              {editingId === entry.sNo ? (
                // Edit mode
                <>
                  <td className="border border-gray-300 px-4 py-2 text-center">{entry.sNo}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <input
                      type="text"
                      value={editData.date || ""}
                      onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                      className="w-full px-2 py-1 border border-gray-400 rounded"
                    />
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <input
                      type="text"
                      value={editData.particulars || ""}
                      onChange={(e) => setEditData({ ...editData, particulars: e.target.value })}
                      className="w-full px-2 py-1 border border-gray-400 rounded"
                    />
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <select
                      value={editData.transactionType || "Cash In"}
                      onChange={(e) => setEditData({ ...editData, transactionType: e.target.value as "Cash In" | "Cash Out" })}
                      className="w-full px-2 py-1 border border-gray-400 rounded"
                    >
                      <option>Cash In</option>
                      <option>Cash Out</option>
                    </select>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <input
                      type="number"
                      value={editData.amount || ""}
                      onChange={(e) => setEditData({ ...editData, amount: parseInt(e.target.value) || 0 })}
                      className="w-full px-2 py-1 border border-gray-400 rounded"
                    />
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                    {entry.balance.toFixed(0)}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    <button
                      onClick={() => saveEdit(entry.sNo)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm mr-2"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                // View mode
                <>
                  <td className="border border-gray-300 px-4 py-2 text-center">{entry.sNo}</td>
                  <td className="border border-gray-300 px-4 py-2 text-center">{entry.date}</td>
                  <td className="border border-gray-300 px-4 py-2">{entry.particulars}</td>
                  <td
                    className={`border border-gray-300 px-4 py-2 text-center font-semibold ${
                      entry.transactionType === "Cash In"
                        ? "bg-green-700 text-white"
                        : "bg-red-700 text-white"
                    }`}
                  >
                    {entry.transactionType}
                  </td>
                  <td
                    className={`border border-gray-300 px-4 py-2 text-right ${
                      entry.transactionType === "Cash In" ? "bg-green-100" : "bg-red-100"
                    }`}
                  >
                    {entry.amount.toFixed(0)}
                  </td>
                  <td
                    className={`border border-gray-300 px-4 py-2 text-right font-semibold ${
                      entry.balance >= 0 ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {entry.balance.toFixed(0)}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    <button
                      onClick={() => startEdit(entry)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(entry.sNo)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
