import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auth Test Bench",
  description: "Skeleton for testing Node.js authentication libraries",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-gray-950 text-gray-100">{children}</body>
    </html>
  );
}
