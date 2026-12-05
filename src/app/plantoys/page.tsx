import { ArrowUpRight, ShoppingCart } from "lucide-react";
import { FloatingGroupbuyBtn } from "@/components/floating-groupbuy-btn";
import { PLANTOYS, PLANTOYS_AGE_ORDER, type PlantoyAge } from "@/data/plantoys";
import { PLANTOYS_GROUPBUY_URL } from "@/data/groupbuy";

const AGE_NOTES: Record<PlantoyAge, string> = {
  "18m+": "形狀、顏色和動作的反覆探索。",
  "24m+": "分類、順序與生活情境的遊戲。",
  "36m+": "角色故事、雙手協調與組合操作。",
};

const PLANTOYS_GROUPBUY_ITEM_IDS: Record<string, string> = {
  PT4627: "3706068",
  PT2403: "3706130",
  PT5401: "3706138",
  PT5925: "3706064",
  PT3673: "3706368",
  PT3668: "3706369",
  PT3669: "3706370",
  PT3670: "3706371",
  PT3663: "3706372",
  PT3664: "3706373",
  PT3665: "3706374",
  PT3666: "3706375",
  PT3667: "3706376",
  PT3671: "3706366",
  PT3672: "3706367",
  PT2612: "3706379",
  PT2614: "3706381",
  PT2602: "3706383",
  PT2603: "3706384",
  PT2608: "3706387",
  PT3627: "3706027",
  PT3600: "3706033",
  PT3415: "3706036",
  PT5360: "3706139",
  PT5468: "3706151",
  PT5394: "3706136",
  PT4101: "3706074",
  PT5927: "3706065",
  PT5539: "3706167",
  PT5540: "3706168",
  PT5923: "3706063",
  PT3451: "3706044",
  PT3493: "3706045",
  PT3487: "3706048",
  PT2626: "3706338",
  PT2627: "3706339",
  PT2628: "3706340",
  PT2629: "3706341",
  PT2630: "3706342",
  PT2631: "3706343",
};

export default function PlanToysPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 pt-6 sm:px-6 sm:pt-10">
      <section className="overflow-hidden rounded-[1.6rem] bg-[#244c3e] px-6 py-8 text-[#fffaf0] shadow-sm sm:px-10 sm:py-10">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[3px] text-[#c9d6cc]">PlanToys · Learn through play</p>
        <h1 className="m-0 max-w-2xl font-serif text-4xl font-black leading-tight sm:text-5xl">PlanToys 教具</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#f4e8d8] sm:text-base">依照適玩年齡整理這次團購裡的教具，每款用簡短文字直接說明孩子在玩什麼。</p>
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
              <div className="mt-5 flex flex-col gap-3">
                {items.map((item) => {
                  const groupbuyItemId = PLANTOYS_GROUPBUY_ITEM_IDS[item.code];
                  const href = groupbuyItemId ? `${PLANTOYS_GROUPBUY_URL}#item-${groupbuyItemId}` : PLANTOYS_GROUPBUY_URL;
                  return (
                    <a key={item.code} href={href} target="_blank" rel="noopener noreferrer" className="group relative grid min-w-0 grid-cols-[5rem_minmax(0,1fr)] gap-3 rounded-2xl border border-[#e5e1db] bg-white p-3 pr-14 shadow-xs transition hover:-translate-y-0.5 hover:border-[#c18b61] hover:shadow-md sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 sm:p-4 sm:pr-16">
                      <div className="row-span-3 flex h-20 w-20 items-center justify-center rounded-xl bg-[#f3ead9] p-2 sm:h-24 sm:w-24 sm:p-2.5">
                        <img src={item.image} alt={`${item.name} 商品縮圖`} loading="lazy" className="h-full w-full object-contain" />
                      </div>
                      <div className="flex min-w-0 items-baseline gap-2">
                        <h3 className="min-w-0 text-base font-black leading-snug text-[#243a32] sm:text-lg">{item.name}</h3>
                        <span className="shrink-0 text-xs font-bold tracking-wide text-[#9a7654]">{item.code}</span>
                      </div>
                      <p className="m-0 text-sm leading-6 text-[#655f57]">{item.description}</p>
                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d89a25] bg-[#f6c45a] text-[#244c3e] sm:right-4 sm:top-4" title="前往團購頁對應商品" aria-label="前往團購頁對應商品">
                        <ShoppingCart className="h-4 w-4 stroke-[1.9] sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                    </a>
                  );
                })}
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
