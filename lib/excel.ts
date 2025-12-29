import ExcelJS from "exceljs";
import { CashEntry } from "@/types/cash";

export const exportToExcel = async (entries: CashEntry[]) => {
  // Create workbook
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Cash Book");

  // Define columns
  ws.columns = [
    { header: "S No", key: "sNo", width: 10 },
    { header: "Date", key: "date", width: 14 },
    { header: "Particulars", key: "particulars", width: 40 },
    { header: "Transaction Type", key: "transactionType", width: 20 },
    { header: "Amount", key: "amount", width: 16 },
    { header: "Balance", key: "balance", width: 16 },
  ];

  // Style header row
  const headerRow = ws.getRow(1);
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 12 };
  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF17A2B8" }, // Teal
  };
  headerRow.alignment = { horizontal: "center", vertical: "middle" };
  headerRow.height = 25;

  // Add borders to header
  headerRow.eachCell((cell) => {
    cell.border = {
      top: { style: "thin", color: { argb: "FF333333" } },
      left: { style: "thin", color: { argb: "FF333333" } },
      bottom: { style: "thin", color: { argb: "FF333333" } },
      right: { style: "thin", color: { argb: "FF333333" } },
    };
  });

  // Add data rows
  entries.forEach((entry, index) => {
    const row = ws.addRow({
      sNo: entry.sNo,
      date: entry.date,
      particulars: entry.particulars,
      transactionType: entry.transactionType,
      amount: entry.amount,
      balance: entry.balance,
    });

    row.height = 22;

    // S No - centered
    row.getCell(1).alignment = { horizontal: "center", vertical: "middle" };

    // Date - centered
    row.getCell(2).alignment = { horizontal: "center", vertical: "middle" };

    // Particulars - left aligned with light gray background
    row.getCell(3).alignment = { horizontal: "left", vertical: "middle" };
    row.getCell(3).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFF5F5F5" },
    };

    // Transaction Type - Green for Cash In, Red for Cash Out
    const txnCell = row.getCell(4);
    txnCell.alignment = { horizontal: "center", vertical: "middle" };
    if (entry.transactionType === "Cash In") {
      txnCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF28A745" }, // Green
      };
      txnCell.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
    } else {
      txnCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFDC3545" }, // Red
      };
      txnCell.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
    }

    // Amount - Light green/red background
    const amountCell = row.getCell(5);
    amountCell.alignment = { horizontal: "right", vertical: "middle" };
    amountCell.numFmt = "#,##0";
    if (entry.transactionType === "Cash In") {
      amountCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFD4EDDA" }, // Light Green
      };
      amountCell.font = { bold: true, color: { argb: "FF155724" } };
    } else {
      amountCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFF8D7DA" }, // Light Red
      };
      amountCell.font = { bold: true, color: { argb: "FF721C24" } };
    }

    // Balance - Colored based on positive/negative
    const balanceCell = row.getCell(6);
    balanceCell.alignment = { horizontal: "right", vertical: "middle" };
    balanceCell.numFmt = "#,##0";
    if (entry.balance >= 0) {
      balanceCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFE7F7F4" }, // Light teal
      };
      balanceCell.font = { bold: true, color: { argb: "FF0C5460" }, size: 11 };
    } else {
      balanceCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFF5E6E8" }, // Light pink
      };
      balanceCell.font = { bold: true, color: { argb: "FF721C24" }, size: 11 };
    }

    // Add borders to all cells in row
    row.eachCell((cell) => {
      cell.border = {
        top: { style: "thin", color: { argb: "FF333333" } },
        left: { style: "thin", color: { argb: "FF333333" } },
        bottom: { style: "thin", color: { argb: "FF333333" } },
        right: { style: "thin", color: { argb: "FF333333" } },
      };
    });
  });

  // Generate filename
  const today = new Date();
  const filename = `Cash_Book_${today.getDate().toString().padStart(2, "0")}-${(
    today.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${today.getFullYear()}.xlsx`;

  // Write to buffer and download
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};
