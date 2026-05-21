import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// 1. Import Provider ที่เราสร้างไว้เข้ามา
import AppQueryProvider from "./app-query-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Food List App",
  description: "Homework 10-11",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* 2. นำ AppQueryProvider มาครอบ children ไว้ */}
        <AppQueryProvider>
          {children}
        </AppQueryProvider>
      </body>
    </html>
  );
}