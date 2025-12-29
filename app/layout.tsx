import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cash Book Manager",
  description: "Event management cash tracking with Excel export",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
