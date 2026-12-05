import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PlanToys 教具｜CJ House Lifestyle",
  description: "依適玩年齡整理 PlanToys 教具，快速看看每款玩具可以怎麼玩。",
};

export default function PlanToysLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
