import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "經典繪本｜分齡讀出不同樂趣 - CJ House Lifestyle",
  description: "從觀察指認、分齡共讀，到想像與表達。挑選適合親子共讀的經典繪本書單。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className="antialiased min-h-screen flex flex-col bg-[#f7f5f1] text-[#37332f]">
        <Suspense fallback={<div className="h-14 border-b border-[#e5e1db] bg-[#f7f5f1] sm:h-16" />}>
          <AppShell>{children}</AppShell>
        </Suspense>
      </body>
    </html>
  );
}
