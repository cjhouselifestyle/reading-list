"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isKidsClothes = pathname.startsWith("/kids-clothes");

  return (
    <>
      {!isKidsClothes && <Navbar />}
      <main className="flex-1">{children}</main>
      {!isKidsClothes && (
        <footer className="border-t border-[#e5e1db] py-8 text-center text-xs text-[#77716b] no-print">
          <p>© 2026 CJ House Lifestyle. All rights reserved.</p>
        </footer>
      )}
    </>
  );
}
