import type { Metadata } from "next";
import CjhouseReadingGuide from "@/components/cjhouse-reading-guide";

export const metadata: Metadata = {
  title: "CJHOUSE × KIDsREAD｜命定點讀筆團",
  description: "依照孩子的年齡與喜好，找到適合的 KIDsREAD 點讀筆、套組與繪本。",
};

export default function KidsReadPage() {
  return <CjhouseReadingGuide />;
}
