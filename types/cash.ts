export interface CashEntry {
  sNo: number;
  date: string; // DD-MMM format
  particulars: string;
  transactionType: 'Cash In' | 'Cash Out';
  amount: number;
  balance: number;
}
