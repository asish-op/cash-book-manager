"use client";

import { useState, useEffect } from "react";
import CashForm from "@/components/CashForm";
import CashTable from "@/components/CashTable";
import ExportExcel from "@/components/ExportExcel";
import { CashEntry } from "@/types/cash";

export default function Home() {
  const [entries, setEntries] = useState<CashEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Load entries from JSON file on mount
  useEffect(() => {
    fetch("/api/entries")
      .then((res) => res.json())
      .then((data) => {
        setEntries(data);
        setIsLoaded(true);
      })
      .catch((error) => {
        console.error("Failed to load entries:", error);
        setIsLoaded(true);
      });
  }, []);

  // Save entries to JSON file whenever they change
  useEffect(() => {
    if (isLoaded) {
      fetch("/api/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entries),
      }).catch((error) => console.error("Failed to save entries:", error));
    }
  }, [entries, isLoaded]);

  const addEntry = (
    date: string,
    particulars: string,
    transactionType: "Cash In" | "Cash Out",
    amount: number
  ) => {
    const lastBalance = entries.length > 0 ? entries[entries.length - 1].balance : 0;
    const newBalance =
      transactionType === "Cash In" ? lastBalance + amount : lastBalance - amount;

    const newEntry: CashEntry = {
      sNo: entries.length + 1,
      date,
      particulars,
      transactionType,
      amount,
      balance: newBalance,
    };

    setEntries([...entries, newEntry]);
  };

  const editEntry = (
    sNo: number,
    date: string,
    particulars: string,
    transactionType: "Cash In" | "Cash Out",
    amount: number
  ) => {
    const updatedEntries = entries.map((entry) => {
      if (entry.sNo === sNo) {
        return {
          ...entry,
          date,
          particulars,
          transactionType,
          amount,
        };
      }
      return entry;
    });

    // Recalculate balances properly
    const recalculatedEntries: CashEntry[] = [];
    let runningBalance = 0;

    updatedEntries.forEach((entry) => {
      const newBalance =
        entry.transactionType === "Cash In"
          ? runningBalance + entry.amount
          : runningBalance - entry.amount;
      runningBalance = newBalance;
      recalculatedEntries.push({ ...entry, balance: newBalance });
    });

    setEntries(recalculatedEntries);
    setEditingId(null);
  };

  const deleteEntry = (sNo: number) => {
    if (confirm("Are you sure you want to delete this entry?")) {
      const updatedEntries = entries
        .filter((entry) => entry.sNo !== sNo)
        .map((entry, index) => ({
          ...entry,
          sNo: index + 1,
        }));

      // Recalculate balances properly
      const recalculatedEntries: CashEntry[] = [];
      let runningBalance = 0;

      updatedEntries.forEach((entry) => {
        const newBalance =
          entry.transactionType === "Cash In"
            ? runningBalance + entry.amount
            : runningBalance - entry.amount;
        runningBalance = newBalance;
        recalculatedEntries.push({ ...entry, balance: newBalance });
      });

      setEntries(recalculatedEntries);
      setEditingId(null);
    }
  };

  const clearAllEntries = () => {
    if (confirm("Are you sure you want to delete all entries? This cannot be undone.")) {
      setEntries([]);
      fetch("/api/entries", { method: "DELETE" })
        .catch((error) => console.error("Failed to clear entries:", error));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Cash Book Manager</h1>
          <p className="text-gray-600">Event management cash tracking</p>
        </header>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Entry</h2>
          <CashForm onAddEntry={addEntry} />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Cash Book Entries</h2>
            <div className="flex gap-3">
              {entries.length > 0 && (
                <>
                  <button
                    onClick={clearAllEntries}
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-md transition duration-200"
                  >
                    Clear All
                  </button>
                  <ExportExcel entries={entries} />
                </>
              )}
            </div>
          </div>
          <CashTable 
            entries={entries} 
            onEdit={editEntry}
            onDelete={deleteEntry}
            editingId={editingId}
            onEditingIdChange={setEditingId}
          />
        </div>
      </div>
    </div>
  );
}
