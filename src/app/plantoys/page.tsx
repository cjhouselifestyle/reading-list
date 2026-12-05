import { ArrowUpRight } from "lucide-react";
import { FloatingGroupbuyBtn } from "@/components/floating-groupbuy-btn";
import { PLANTOYS, PLANTOYS_AGE_ORDER, type PlantoyAge } from "@/data/plantoys";
import { PLANTOYS_GROUPBUY_URL } from "@/data/groupbuy";

const AGE_NOTES: Record<PlantoyAge, string> = {
  "18m+": "先從放入、配對、疊高和推行開始，讓孩子用雙手探索玩具怎麼動。",
  "24m+": "可以加入切開、分類、組合和順序，陪孩子把動作和生活經驗連在一起。",
  "36m+": "玩法可以再拉長一點，加入角色、故事、工具操作和自己解決問題的空間。",
};

export default function PlanToysPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 pt-6 sm:px-6 sm:pt-10">
      <section className="overflow-hidden rounded-[1.6rem] bg-[#244c3e] px-6 py-8 text-[#fffaf0] shadow-sm sm:px-10 sm:py-10">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[3px] text-[#c9d6cc]">PlanToys · Learn through play</p>
        <h1 className="m-0 max-w-2xl font-serif text-4xl font-black leading-tight sm:text-5xl">PlanToys 教具</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#f4e8d8] sm:text-base">依照適玩年齡整理這次團購裡的教具，先用縮圖和幾句話，快速找到孩子可能會喜歡的玩法。</p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="依年齡瀏覽">
          {PLANTOYS_AGE_ORDER.map((age) => <a key={age} href={`#${age}`} className="cursor-pointer rounded-full border border-[#9eb3a5] px-4 py-2 text-sm font-bold text-[#fffaf0] transition hover:bg-[#f4e8d8] hover:text-[#244c3e]">{age}</a>)}
          <a href={PLANTOYS_GROUPBUY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#f4e8d8] px-4 py-2 text-sm font-bold text-[#244c3e] transition hover:bg-white">看完整團購品項 <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </section>

      <div className="mt-10 space-y-12">
        {PLANTOYS_AGE_ORDER.map((age) => {
          const items = PLANTOYS.filter((item) => item.age === age);
          return (
            <section key={age} id={age} className="scroll-mt-24" aria-labelledby={`plantoys-${age}`}>
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e5e1db] pb-3">
                <div>
                  <p className="m-0 text-xs font-bold tracking-[0.16em] text-[#77716b]">適玩年齡</p>
                  <h2 id={`plantoys-${age}`} className="mt-1 text-2xl font-black text-[#244c3e] sm:text-3xl">{age}</h2>
                </div>
                <p className="m-0 max-w-xl text-sm leading-6 text-[#77716b]">{AGE_NOTES[age]}</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {items.map((item) => (
                  <article key={item.code} className="flex min-w-0 flex-col rounded-2xl border border-[#e5e1db] bg-white p-3 shadow-xs sm:p-4">
                    <div className="flex h-36 items-center justify-center rounded-xl bg-[#f3ead9] p-3 sm:h-44">
                      <img src={item.image} alt={`${item.name} 商品縮圖`} loading="lazy" className="h-full w-full object-contain" />
                    </div>
                    <p className="mt-3 text-[11px] font-bold tracking-wide text-[#9a7654]">{item.code}</p>
                    <h3 className="mt-1 text-base font-black leading-snug text-[#243a32] sm:text-lg">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#655f57]">{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-12 text-center text-xs leading-5 text-[#77716b]">年齡分區是依玩法難度整理的參考，實際適玩年齡與商品警語請以團購頁及商品包裝為準。</p>
      <FloatingGroupbuyBtn />
    </div>
  );
}
