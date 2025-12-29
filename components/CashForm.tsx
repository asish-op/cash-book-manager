"use client";

import { useState, FormEvent } from "react";

interface CashFormProps {
  onAddEntry: (
    date: string,
    particulars: string,
    transactionType: "Cash In" | "Cash Out",
    amount: number
  ) => void;
}

export default function CashForm({ onAddEntry }: CashFormProps) {
  const [date, setDate] = useState("");
  const [particulars, setParticulars] = useState("");
  const [transactionType, setTransactionType] = useState<"Cash In" | "Cash Out">("Cash In");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!date || !particulars || !amount) {
      alert("Please fill all fields");
      return;
    }

    const amountValue = parseFloat(amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    // Format date to DD-MMM
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    });

    onAddEntry(formattedDate, particulars, transactionType, amountValue);

    // Reset form
    setParticulars("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Date
        </label>
        <input
          type="date"
          id="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label htmlFor="particulars" className="block text-sm font-medium text-gray-700 mb-1">
          Particulars
        </label>
        <input
          type="text"
          id="particulars"
          value={particulars}
          onChange={(e) => setParticulars(e.target.value)}
          placeholder="Enter description"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label htmlFor="transactionType" className="block text-sm font-medium text-gray-700 mb-1">
          Transaction Type
        </label>
        <select
          id="transactionType"
          value={transactionType}
          onChange={(e) => setTransactionType(e.target.value as "Cash In" | "Cash Out")}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Cash In">Cash In</option>
          <option value="Cash Out">Cash Out</option>
        </select>
      </div>

      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
          Amount
        </label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0"
          step="0.01"
          min="0"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
        >
          Add Entry
        </button>
      </div>
    </form>
  );
}
