import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { CashEntry } from "@/types/cash";

const DATA_FILE = path.join(process.cwd(), "data", "entries.json");

// Ensure data directory exists
function ensureDataDir() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  }
}

// GET all entries
export async function GET() {
  try {
    ensureDataDir();
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    const entries: CashEntry[] = JSON.parse(data);
    return NextResponse.json(entries);
  } catch (error) {
    return NextResponse.json([], { status: 200 });
  }
}

// POST - save all entries
export async function POST(request: Request) {
  try {
    ensureDataDir();
    const entries: CashEntry[] = await request.json();
    fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to save data" },
      { status: 500 }
    );
  }
}

// DELETE - clear all entries
export async function DELETE() {
  try {
    ensureDataDir();
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to clear data" },
      { status: 500 }
    );
  }
}
