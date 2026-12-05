import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PlanToys 教具｜CJ House Lifestyle",
  description: "依適玩年齡整理 PlanToys 教具，簡短說明每款教具的玩法。",
};

export default function PlanToysLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
