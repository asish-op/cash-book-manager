# Cash Book Manager

A Next.js application for tracking event management cash flow with professional Excel export capabilities.

## Features

- ✅ **Cash Entry Management**: Add cash in/out transactions with date, particulars, and amounts
- ✅ **Running Balance**: Automatically calculates running balance for each entry
- ✅ **Live Preview**: Real-time table preview matching Excel layout
- ✅ **Styled Excel Export**: Export to `.xlsx` with professional formatting:
  - Teal header with bold text
  - Color-coded transaction types (Green for Cash In, Red for Cash Out)
  - Color-coded amounts and balances
  - Borders and auto-adjusted column widths
  - No decimal formatting for amounts

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Excel Export**: SheetJS (xlsx)
- **Deployment**: Client-side only (no backend required)

## Getting Started

### Prerequisites

- Node.js 20+ installed
- npm or yarn package manager

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Create a production build:

```bash
npm run build
```

### Production

Start the production server:

```bash
npm start
```

## Project Structure

```
/app
  page.tsx          - Main cash book page
  layout.tsx        - Root layout
  globals.css       - Global styles
/components
  CashForm.tsx      - Entry form component
  CashTable.tsx     - Table preview component
  ExportExcel.tsx   - Excel download button
/lib
  excel.ts          - Excel generation logic with styling
/types
  cash.ts           - TypeScript interfaces
```

## Usage

1. **Add Entry**: Fill in date, particulars, transaction type, and amount
2. **View Table**: See all entries with running balance
3. **Download Excel**: Click "Download Excel" button to export styled `.xlsx` file

## Excel Format

| S No | Date | Particulars | Transaction Type | Amount | Balance |
|------|------|-------------|------------------|--------|---------|
| Teal header with bold text |||||
| Auto-increment | DD-MMM | Description | Cash In/Out (colored) | Amount (colored) | Balance (colored) |

## Enhancement Ideas

- [ ] localStorage persistence
- [ ] Edit/Delete entries
- [ ] Event name / Vendor column
- [ ] Monthly report summaries
- [ ] PDF export
- [ ] Mobile responsiveness improvements
- [ ] Authentication

## License

MIT

---

Built for event management cash tracking.
