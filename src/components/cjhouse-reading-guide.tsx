"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Play, ShoppingCart, X } from "lucide-react";
import { FloatingGroupbuyBtn } from "@/components/floating-groupbuy-btn";
import { kidsreadFormCatalog } from "../data/kidsread-form-catalog";
import "./cjhouse-reading-guide.css";

const FORM_URL = "https://p2.groupbuyforms.tw/q23h9";
const FAQ_URL = "https://www.kidsread.com.tw/pages/faq-talking-pen-operate";

// GroupBuyForms exposes stable item anchors, so product actions can open the
// matching item instead of sending every click back to the form's top.
const FORM_ITEM_IDS: Record<string, string> = {
  "PLUS版3.0 錄音點讀筆-單筆套組": "37850216",
  "PLUS 版 3.0 錄音點讀筆 -單筆": "37850217",
  "0–2歲幼幼包": "37850221",
  "2–3歲小童包": "37850222",
  "3–4歲中童包": "37850223",
  "Goodnight, Baby Dinosaurs 小恐龍晚安魔法 - 夜燈書 + 小暴龍抱枕": "37850109",
  "Goodnight, Baby Dinosaurs 小恐龍晚安魔法 - 夜燈書 + 三角龍抱枕": "37850110",
  "Busy Day+Busy Helpers找找遊戲翻翻書": "37850111",
  "Busy Helpers 找找遊戲翻翻書": "37850112",
  "Busy Day 找找遊戲翻翻書": "37850113",
  "Yoga Adventure! 瑜伽冒險書 + 瑜伽小卡": "37850114",
  "IMAGINE IF...FRUITS & VEGGIES+BUGS & FLOWERS 互動操作書": "37850116",
  "IMAGINE IF...BUGS & FLOWERS 互動操作書（2冊）": "37850117",
  "IMAGINE IF...FRUITS & VEGGIES 互動操作書（2冊）": "37850119",
  "Flip Flap！色彩 × 形狀 認知翻翻書": "37850120",
  "Press-out play 立體拼圖遊戲書": "37850121",
  "Look, find & slide! 躲貓貓滑塊遊戲書": "37850122",
  "Look, Find & Slide! 躲貓貓滑塊遊戲書": "37850122",
  "LIFT-THE-FLAP&PLAY 角色扮演遊戲書 第一輯（2冊）": "37850123",
  "Twinkle, Twinkle, Little Star 兒童經典歌謠有聲書": "37850125",
  "Jane Foster's 互動硬頁操作書 第一輯（2冊）": "37850126",
  "Jane Foster's 互動硬頁操作書 第二輯（2冊）": "37850127",
  "Jane Foster's 互動硬頁操作書": "37850127",
  "Little Skill Seekers 認知學習練習本（6冊）": "37850128",
  "100 Words to Learn_雙語遊戲圖典（2冊）": "37849998",
  "NATURE & ME 三語自然聲音書": "37850001",
  "艾瑞卡爾經典繪本": "37849953",
  "JY books 英文故事繪本套組1": "37849954",
  "幼兒英文學習繪本": "37849957",
  "精選音樂繪本（4冊）": "37849958",
  "經典童謠洞洞書_寶貝組（0-2歲）": "37849959",
  "經典童謠洞洞書_幼幼組（2-3歲）": "37849960",
  "The Very Hungry Caterpillar": "37849962",
  "Brown Bear， Brown Bear， What Do You See? 點讀繪本": "37849963",
  "Today Is Monday 點讀繪本": "37849964",
  "Cleo's Alphabet Book 點讀繪本": "37849976",
  "Dear Zoo 點讀繪本": "37849977",
  "Who Stole the Cookies from the Cookie Jar? 點讀繪本": "37849979",
  "We All Go Traveling By 點讀繪本": "37849980",
  "Up Up Up 點讀繪本": "37849981",
  "Walking through the Jungle 點讀繪本": "37849982",
  "A Hole in the Bottom of the Sea 點讀繪本": "37849983",
  "Cows in the Kitchen 點讀繪本": "37849984",
  "Five Little Ducks 點讀繪本": "37849985",
  "The Wheels on the Bus 點讀繪本": "37849986",
  "Down in the Jungle 點讀繪本": "37849987",
  "Down by the Station 點讀繪本": "37849988",
  "Dry Bones 點讀繪本": "37849989",
  "KIDsREAD 有聲積木_Talking Alphabet Blocks+自然發音遊戲字卡": "37850046",
  "TALKING ALPHABET BLOCKS 有聲積木": "37850047",
  "小象TINO的農場攝影集 雙語繪本": "37850080",
  "Kingsley 的異想世界 雙語繪本": "37850081",
  "Copy That, Copy Cat! 仿生科學互動翻翻書": "37850082",
  "Math Machine 神奇數學機器": "37850083",
  "Magic Folding Flaps 我的第一套雙向翻頁小百科": "37850084",
  "Animal Magic-In the Ocean/In the Jungle 雙語百葉窗書（2冊）": "37850091",
  "Sherldog Holmes 福爾摩斯與失蹤的蘭花 雙語偵探推理書": "37850094",
  "Big Cities Little Foodies 雙語繪本（3冊）": "37850099",
  "《加斯頓的快遞任務》 點讀互動書": "37850188",
  "不可思議系列（立體書） 《昆蟲驚奇之旅》《木乃伊神秘之旅》": "37850190",
  "翻玩看世界系列（翻翻書） 《著名建築》 《環球巡禮》": "37850192",
  "西遊記立體書 點讀版 第2輯": "37850194",
  "西遊記立體書 點讀版 第3輯": "37850195",
  "《與狗店長樂讀詩》系列硬頁操作書 - 春夏秋冬": "37850033",
  "《與狗店長樂讀詩》系列硬頁操作書 - 遊山玩水": "37850035",
  "《與狗店長樂讀詩》系列硬頁操作書 - 交通工具": "37850036",
  "莉莉遊世界 地理遊戲書（3冊）": "37850007",
  "小小職人 四語互動翻翻書（5冊）": "37850008",
  "KiDiDOC 超好玩！互動知識書 第一輯（3冊）": "37850181",
  "KiDiDOC 超好玩!互動知識書 第二輯（3冊）": "37850182",
  "KiDiDOC 超好玩！互動知識書 第三輯（3冊）": "37850183",
  "KiDiDOC 超好玩！互動知識書 第五輯（2冊）": "37850185",
  "有聲黑白卡 Visual Stimulus Talking Cards": "37850012",
  "Phonics Cards 自然發音遊戲字卡": "37850037",
  "ZOOM ZOOM ZOOM PHONICS CVC自然拼音火箭": "37850038",
  "JY Phonics Readers 自然發音點讀教材": "37850040",
  "Forward Phonics 自然發音 橋樑書（30冊）": "37850043",
  "Animal Phonics Readers 自然發音讀本（24冊）": "37850045",
  "Die-Cut reading_夢幻紙雕童話故事書": "37850002",
  "Start Small, Think Big_雙語自然科普繪本 第一輯（2冊）": "37850003",
  "ㄅㄆㄇ注音學習全套（ㄅㄆㄇ故事王國+ㄅㄆㄇ商店街+拼音機器人）": "37850066",
  "ㄅㄆㄇ故事王國 注音學習套組（進階）+加購3本非點讀趣味寫字本": "37850067",
  "ㄅㄆㄇ故事王國 注音學習套組（進階）": "37850068",
  "ㄅㄆㄇ 商店街 聲符篇 注音學習套裝初階（2冊）": "37850069",
  "小康軒拼音機器人點讀版": "37850070",
};

function getGroupBuyItemUrl(title: string) {
  const itemId = FORM_ITEM_IDS[title];
  return itemId ? `${FORM_URL}#item-${itemId}` : FORM_URL;
}

type CategoryKey =
  | "all"
  | "bilingual"
  | "eng-play"
  | "phonics"
  | "jy-books"
  | "eric-carle"
  | "talking-blocks"
  | "eng-story"
  | "phonetic"
  | "kididoc"
  | "zh-play"
  | "geo-science"
  | "poetry"
  | "music";

type CjProduct = {
  title: string;
  description: string;
  age: string;
  price: string;
  image?: string;
  category: CategoryKey;
  tags: string[];
  lowStock?: boolean;
  soldOut?: boolean;
  discount?: string;
  highlights?: string[];
  highlightNote?: string;
};

const categoryFilters: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "全部書籍" },
  { key: "bilingual", label: "雙語／科普" },
  { key: "eng-play", label: "英文操作／遊戲" },
  { key: "phonics", label: "自然發音／橋樑" },
  { key: "jy-books", label: "JY Books" },
  { key: "eric-carle", label: "JY Books Eric Carle 爺爺系列" },
  { key: "talking-blocks", label: "有聲積木／字卡" },
  { key: "eng-story", label: "英文繪本／小說" },
  { key: "phonetic", label: "注音學習" },
  { key: "kididoc", label: "KiDiDOC 知識書" },
  { key: "zh-play", label: "中文立體／操作" },
  { key: "geo-science", label: "地理／科普" },
  { key: "poetry", label: "古典詩詞" },
  { key: "music", label: "音樂／有聲卡" },
];

const bundles = [
  {
    age: "0–2 歲",
    title: "0–2歲幼幼包",
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/7b/576/7b263075936b4a4e8f8b240a88d28605.jpg",
    discount: "7.4折",
    price: "NT$4,180",
    items: [
      "點讀筆",
      "Twinkle, Twinkle, Little Star 兒童經典歌謠有聲書",
      "NATURE & ME 三語自然聲音書",
      "經典童謠洞洞書",
    ],
  },
  {
    age: "2–3 歲",
    title: "2–3歲小童包",
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/4a/576/4a289cef6e75434ab41023a073088e67.jpg",
    discount: "7.9折",
    price: "NT$3,580",
    items: [
      "點讀筆",
      "Animal Magic 雙語百葉窗書（2冊）",
      "Flip Flap！色彩 × 形狀認知翻翻書",
    ],
  },
  {
    age: "3–4 歲",
    title: "3–4歲中童包",
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/4d/576/4d563c80206c4fdca80503e6321d544a.jpg",
    discount: "7.9折",
    price: "NT$3,680",
    items: ["點讀筆", "Phonics Cards 自然發音遊戲字卡", "Busy Helpers 找找遊戲翻翻書"],
  },
];

const recommendations: CjProduct[] = [
  {
    title: "NATURE & ME 三語自然聲音書",
    description: "用自然聲音與三語內容，陪孩子從生活裡開始認識世界。",
    age: "0–2 歲",
    price: "NT$490",
    category: "bilingual",
    tags: ["三語聲音書", "自然主題"],
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/1b/576/1be6c841e5824bda8160635887efdb4d.jpg",
    highlights: [
      "中英法三語內容，多語學習！",
      "100 種自然聲音，點一點就能探索",
      "從動物、植物到生活場景，邊聽邊認識世界",
      "培養聽力、觀察力與語感",
    ],
  },
  {
    title: "Jane Foster's 互動硬頁操作書",
    description: "翻、拉、推的互動機關，讓孩子一邊操作、一邊接觸英文。",
    age: "0–2 歲",
    price: "NT$799",
    category: "eng-play",
    tags: ["互動硬頁書", "翻拉推機關"],
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/38/288/38f7af4f7a0b45d9a8c2c49e86eb389f.jpg",
    highlights: [
      "翻、拉、推機關，孩子能主動操作",
      "硬頁設計耐翻耐玩，適合反覆閱讀",
      "把生活英文放進遊戲，邊玩邊學",
      "親子共讀或自己探索都合適",
    ],
  },
  {
    title: "Look, Find & Slide! 躲貓貓滑塊遊戲書",
    description: "一邊滑動、一邊找找看，讓孩子在遊戲中發現英文。",
    age: "0–2 歲",
    price: "NT$1,100",
    category: "eng-play",
    tags: ["滑塊遊戲書", "找找看"],
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/d2/288/d2ce3af1f7054aa7a065056ebf67185a.jpg",
    highlights: [
      "滑動機關結合找找看，互動性高",
      "培養觀察力、專注力與手眼協調",
      "重複操作也不無聊，適合喜歡探索的孩子",
      "在情境中練習圖片單字，邊玩邊認識英文",
    ],
  },
  {
    title: "Busy Day 找找遊戲翻翻書",
    description: "翻翻、找找、點讀都有不同音效，讓孩子反覆探索也不無聊。",
    age: "2–4 歲",
    price: "NT$760",
    category: "eng-play",
    tags: ["找找遊戲", "翻翻書"],
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/c8/288/c8198d7b3d9249c586a575060d01ecd6.jpg",
    highlights: [
      "找找、翻翻、點讀都有不同音效",
      "生活情境豐富，孩子更容易投入",
      "練習觀察與專注，建立自主探索習慣",
      "練習句子說話，讓孩子在情境裡自然開口",
    ],
  },
];

const videos = [
  { title: "NATURE & ME", subtitle: "三語自然聲音書示範", image: "/cjhouse/videos/nature-and-me-book-series-title-poster.png", videoSrc: "/cjhouse/videos/nature-and-me-book-series.mp4" },
  { title: "Jane Foster's", subtitle: "互動硬頁書示範", image: "/cjhouse/videos/jane-foster-lets-eat-book-series-title-poster.png", videoSrc: "/cjhouse/videos/jane-foster-lets-eat-book-series.mp4" },
  { title: "Look, Find & Slide!", subtitle: "躲貓貓滑塊示範", image: "/cjhouse/videos/look-find-and-slide-with-audio-title-poster.png", videoSrc: "/cjhouse/videos/look-find-and-slide-with-audio.mp4" },
  { title: "Busy Day", subtitle: "找找翻翻書示範", image: "/cjhouse/videos/busy-day-book-series-title-poster.png", videoSrc: "/cjhouse/videos/busy-day-book-series.mp4" },
];

const recordingVideos = [
  { title: "單層貼紙錄音", subtitle: "單層貼紙錄音示範", image: "/cjhouse/videos/kidsread-recording-sticker-guide-poster.png", videoSrc: "/cjhouse/videos/kidsread-recording-sticker-guide.mp4" },
  { title: "多層貼紙錄音", subtitle: "多層貼紙錄音示範", image: "/cjhouse/videos/kidsread-multilayer-recording-guide-poster.png", videoSrc: "/cjhouse/videos/kidsread-multilayer-recording-guide.mp4" },
];

const reasons = [
  { title: "教材資源非常豐富", items: ["合作出版社多元", "0 歲繪本", "科普讀物", "學科教材"], note: "英文教材尤其豐富" },
  { title: "支援多種語言", items: ["美式英語", "繁體中文", "注音", "日文", "台語"] },
  { title: "錄音貼紙超實用", items: ["普通繪本也能變成點讀書", "同一張貼紙裡可有英中文爸媽音"] },
  { title: "音質清楚細膩", items: ["建立聽力與語感", "清楚自然聲音很重要"] },
  { title: "外出攜帶很方便", items: ["故事音樂放進點讀小卡", "搭車、吃飯、旅行隨點隨聽"] },
  { title: "教材融入音樂", items: ["歌曲律動學習前的教材", "邊玩邊熟悉語感"] },
];

function RemoteImage({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  if (!src) return <div className="product-placeholder">封面確認中</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={className} />;
}
function CartLink({ label = "前往團購表單", productTitle, disabled = false }: { label?: string; productTitle?: string; disabled?: boolean }) {
  if (disabled) {
    return (
      <button className="buy-link buy-link-disabled" type="button" disabled aria-label="已售完" title="已售完">
        <ShoppingCart aria-hidden="true" />
      </button>
    );
  }

  return (
    <a className="buy-link" href={productTitle ? getGroupBuyItemUrl(productTitle) : FORM_URL} target="_blank" rel="noreferrer" aria-label={label} title={label}>
      <ShoppingCart aria-hidden="true" />
    </a>
  );
}

function Countdown() {
  const [state, setState] = useState<{ label: string; values: [number, number, number, number] } | null>(null);

  useEffect(() => {
    const update = () => {
      const launch = new Date("2026-12-21T00:00:00+08:00").getTime();
      const close = new Date("2026-12-28T23:59:59+08:00").getTime();
      const now = Date.now();
      const isBeforeLaunch = now < launch;
      const target = isBeforeLaunch ? launch : close;
      if (now >= close) {
        setState({ label: "本團已結束", values: [0, 0, 0, 0] });
        return;
      }
      const total = Math.max(0, Math.floor((target - now) / 1000));
      setState({
        label: isBeforeLaunch ? "開團倒數" : "收團倒數",
        values: [Math.floor(total / 86400), Math.floor((total % 86400) / 3600), Math.floor((total % 3600) / 60), total % 60],
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (state?.label === "本團已結束") {
    return (
      <div className="hero-schedule-row countdown-bar">
        <span className="hero-schedule-label countdown-label">{state.label}</span>
        <strong className="countdown-ended">謝謝支持 💛</strong>
      </div>
    );
  }

  const values = state ? state.values.map((value, index) => index === 0 ? String(value) : String(value).padStart(2, "0")) : ["--", "--", "--", "--"];
  const labels = ["天", "時", "分", "秒"];

  return (
    <div className="hero-schedule-row countdown-bar" aria-live="polite">
      <span className="hero-schedule-label countdown-label">{state?.label ?? "開團倒數"}</span>
      <div className="countdown-display">
        {values.map((value, index) => (
          <span className="flip-unit" data-unit={labels[index]} key={labels[index]}>
            <span className="flip-number">{value}</span>
            <span className="flip-label">{labels[index]}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const formCategoryLabels: Record<string, string> = {
  bilingual: "雙語／科普",
  "eng-play": "英文操作／遊戲",
  phonics: "自然發音／橋樑",
  "jy-books": "JY Books",
  "eric-carle": "JY Books Eric Carle 爺爺系列",
  "talking-blocks": "有聲積木／字卡",
  "eng-story": "英文繪本／小說",
  phonetic: "注音學習",
  kididoc: "KiDiDOC 知識書",
  "zh-play": "中文立體／操作",
  "geo-science": "地理／科普",
  poetry: "古典詩詞",
  music: "音樂／有聲卡",
};

const ageByCategory: Record<string, string> = {
  bilingual: "2–4 歲",
  "eng-play": "2–4 歲",
  phonics: "5 歲以上",
  "jy-books": "0–2 歲",
  "eric-carle": "0–2 歲",
  "talking-blocks": "2–4 歲",
  "eng-story": "2–4 歲",
  phonetic: "5 歲以上",
  kididoc: "5 歲以上",
  "zh-play": "2–4 歲",
  "geo-science": "2–4 歲",
  poetry: "2–4 歲",
  music: "0–2 歲",
};

function getCatalogAge(title: string, category: string): string {
  if (title.includes("0-2") || title.includes("0–2")) return "0–2 歲";
  if (title.includes("2-3") || title.includes("2–3") || title.includes("3-4") || title.includes("3–4")) return "2–4 歲";
  if (title.includes("5 歲以上") || title.includes("5歲以上")) return "5 歲以上";
  if (title.includes("Goodnight") || title.includes("Twinkle") || title.includes("NATURE & ME") || title.includes("Jane Foster") || title.includes("Look, Find") || title.includes("Flip Flap") || title.includes("艾瑞卡爾") || title.includes("Eric Carle")) return "0–2 歲";
  if (title.includes("Busy Day") || title.includes("Busy Helpers") || title.includes("Yoga Adventure") || title.includes("LIFT-THE-FLAP") || title.includes("Little Skill Seekers")) return "2–4 歲";
  return ageByCategory[category] ?? "2–4 歲";
}

const recommendationDetailsByFormTitle = new Map<string, CjProduct>([
  ["NATURE & ME 三語自然聲音書", recommendations[0]],
  ["Jane Foster's 互動硬頁操作書 第一輯（2冊）", recommendations[1]],
  ["Jane Foster's 互動硬頁操作書 第二輯（2冊）", recommendations[1]],
  ["Look, Find & Slide! 躲貓貓滑塊遊戲書", recommendations[2]],
  ["Busy Day 找找遊戲翻翻書", recommendations[3]],
]);

const outdoorHighlightsByFormTitle = new Map<string, Pick<CjProduct, "tags" | "highlights" | "highlightNote">>([
  ["Twinkle, Twinkle, Little Star 兒童經典歌謠有聲書", {
    tags: ["經典歌謠", "外出推薦"],
    highlights: [
      "穿線遊戲板結合點讀，像小小行動音響",
      "英文朗讀、歌唱、伴奏都能隨時切換",
      "坐車、外出或安撫時都能陪著孩子",
    ],
    highlightNote: "外出攜帶推薦",
  }],
  ["小小職人 四語互動翻翻書（5冊）", {
    tags: ["四語互動", "外出推薦"],
    highlights: [
      "附 7.5 × 10.5cm 點讀小卡，故事可以帶著走",
      "國語、台語、客語、粵語四語學習",
      "等待或外出時，也能用小卡玩一小段",
    ],
    highlightNote: "適合搭配點讀小卡收納冊",
  }],
  ["Big Cities Little Foodies 雙語繪本（3冊）", {
    tags: ["雙語繪本", "外出推薦"],
    highlights: [
      "附 7.5 × 10.5cm 獨家五語點讀小卡",
      "台北、東京、香港的故事都能帶著聽",
      "外出用餐或旅行時，也能玩食物找找遊戲",
    ],
    highlightNote: "小卡尺寸更適合隨身攜帶",
  }],
  ["有聲黑白卡 Visual Stimulus Talking Cards", {
    tags: ["音樂／有聲卡", "外出推薦"],
    highlights: [
      "12 張圖卡，挑幾張就能開始玩",
      "莫札特古典樂與白噪音，外出也能陪伴",
      "可錄下爸媽的聲音，隨時播放熟悉的陪伴",
    ],
    highlightNote: "適合短時間互動與安撫",
  }],
]);

const categoryRecommendationCopy: Record<string, string> = {
  "bilingual": "雙語內容搭配生活情境，陪孩子從共讀開始累積詞彙與理解力。",
  "eng-play": "翻翻、操作或找找遊戲結合點讀，讓孩子邊玩邊接觸自然英文。",
  "phonics": "從聲音、字母到拼讀循序練習，適合建立自然發音與自主閱讀基礎。",
  "jy-books": "生活化英文繪本搭配歌曲、朗讀與點讀，適合反覆共讀與培養語感。",
  "eric-carle": "經典圖像、重複句型與熟悉主題，讓孩子容易投入，也適合反覆點讀。",
  "talking-blocks": "動手操作與聲音互動結合，讓孩子在遊戲中練習發音與辨識。",
  "eng-story": "圖像故事搭配英文朗讀，讓孩子從聽故事開始累積閱讀信心。",
  "phonetic": "用情境、遊戲與反覆練習把注音變得更好理解，適合幼小銜接。",
  "kididoc": "知識內容搭配翻頁機關、情境故事與音效，培養孩子主動探索的習慣。",
  "zh-play": "立體機關與故事音效增加閱讀互動，讓孩子一邊操作、一邊理解內容。",
  "geo-science": "把地理、自然與生活知識放進互動內容，適合親子一起探索世界。",
  "poetry": "故事朗讀、詩詞誦讀與童謠節奏結合，讓古典內容變得好聽又好記。",
  "music": "歌曲、音效與錄音功能一起陪伴孩子，適合短時間互動與日常安撫。",
};

function getCatalogRecommendation(title: string, category: string): string {
  if (title.includes("Goodnight")) return "睡前情境結合記憶遊戲，讓孩子在安定節奏中反覆聆聽與配對。";
  if (title.includes("Busy Day+")) return "找找、翻翻與點讀音效一次擁有，適合親子一起玩出生活英文。";
  if (title.includes("Busy Day")) return "六大生活場景結合找找、翻翻與情境對話，孩子容易投入也能反覆探索。";
  if (title.includes("IMAGINE IF")) return "翻頁與操作機關把英文放進遊戲，適合喜歡動手探索的孩子。";
  if (title.includes("Flip Flap")) return "用翻翻互動認識色彩與形狀，操作簡單、重複玩也不容易膩。";
  if (title.includes("Twinkle")) return "經典童謠結合朗讀、歌唱與伴奏，讓孩子在遊戲中自然熟悉英文聲音。";
  if (title.includes("Jane Foster")) return "翻、拉、推機關搭配硬頁設計，讓孩子能主動操作、邊玩邊建立語感。";
  if (title.includes("Little Skill Seekers")) return "從生活主題與小任務開始練習，讓孩子在遊戲感中累積認知與表達。";
  if (title.includes("100 Words")) return "用圖像、雙語詞彙與遊戲情境擴充生活字彙，適合親子共讀。";
  if (title.includes("艾瑞卡爾") || title.includes("Very Hungry") || title.includes("Brown Bear") || title.includes("Today Is Monday")) return "經典圖像與重複句型朗朗上口，適合親子共讀、歌唱與反覆點讀。";
  if (title.includes("有聲積木") || title.includes("TALKING ALPHABET")) return "把字母、發音與動手操作結合，讓孩子在遊戲中練習辨識與拼讀。";
  if (title.includes("Phonics Cards")) return "用字卡遊戲練習自然發音與字母聲音，適合零碎時間反覆玩。";
  if (title.includes("JY Phonics Readers")) return "自然發音讀本搭配點讀音檔，從跟讀到自主閱讀都有清楚的練習路徑。";
  if (title.includes("Animal Phonics") || title.includes("Forward Phonics")) return "分級讀本搭配自然發音練習，讓孩子把拼讀能力用在真正的故事裡。";
  if (title.includes("KiDiDOC")) return "知識問答、翻頁機關與豐富音效一起探索，孩子容易一玩再玩。";
  if (title.includes("Big Cities")) return "把城市、美食、形狀與數字放進故事遊戲，邊讀邊玩也能認識不同文化。";
  if (title.includes("小小職人")) return "職業情境搭配翻頁操作與多語點讀，孩子能在角色扮演中自然學習。";
  if (title.includes("西遊記")) return "立體場景、角色音效與經典故事結合，讓孩子用互動方式認識古典名著。";
  if (title.includes("與狗店長")) return "故事朗讀、詩詞誦讀與童謠節奏結合，讓古典內容變得好聽又好記。";
  if (title.includes("ㄅㄆㄇ") || title.includes("拼音機器人")) return "把注音發音放進情境遊戲與反覆練習，幫助孩子建立幼小銜接的信心。";
  return categoryRecommendationCopy[category] ?? "點讀內容搭配互動設計，適合依孩子興趣反覆探索。";
}

const catalogBookDescriptions: Record<string, string> = {
  "Goodnight, Baby Dinosaurs 小恐龍晚安魔法 - 夜燈書 + 小暴龍抱枕": "睡前故事結合夜燈與恐龍角色，營造安心的睡前儀式，適合親子一起慢慢讀。",
  "Goodnight, Baby Dinosaurs 小恐龍晚安魔法 - 夜燈書 + 三角龍抱枕": "用溫柔的晚安故事陪孩子入睡，搭配三角龍抱枕增加陪伴感與睡前安全感。",
  "Busy Day+Busy Helpers找找遊戲翻翻書": "把找找、翻翻與生活情境放在一起，孩子能邊玩邊認識日常英文與不同聲音。",
  "Busy Helpers 找找遊戲翻翻書": "以交通與生活場景帶孩子找一找、翻一翻，培養觀察力，也讓英文學習更有畫面。",
  "Busy Day 找找遊戲翻翻書": "熱銷破萬的找找翻翻遊戲書，六大生活場景搭配情境對話，孩子容易投入並反覆探索。",
  "Yoga Adventure! 瑜伽冒險書 + 瑜伽小卡": "把瑜伽動作變成親子遊戲，搭配小卡一起模仿與活動，適合在家或外出短時間動一動。",
  "IMAGINE IF...FRUITS & VEGGIES+BUGS & FLOWERS 互動操作書": "用蔬果、昆蟲與花朵主題帶孩子翻、拉、推，從互動操作中認識自然與生活詞彙。",
  "IMAGINE IF...BUGS & FLOWERS 互動操作書（2冊）": "以昆蟲與花朵為主題的翻頁探索，讓孩子透過小機關觀察細節、接觸自然英文。",
  "IMAGINE IF...FRUITS & VEGGIES 互動操作書（2冊）": "從水果與蔬菜認識顏色、形狀與生活詞彙，邊翻邊玩，適合幼兒建立觀察力。",
  "Flip Flap！色彩 × 形狀 認知翻翻書": "翻翻機關把色彩與形狀變成小遊戲，適合幼兒反覆操作並建立基礎認知。",
  "Press-out play 立體拼圖遊戲書": "把拼圖、立體組合與故事情境結合，讓孩子動手完成作品，也練習專注與手眼協調。",
  "Look, Find & Slide! 躲貓貓滑塊遊戲書": "滑一滑、找一找的互動玩法，讓孩子在尋寶過程中培養觀察力並自然接觸英文。",
  "LIFT-THE-FLAP&PLAY 角色扮演遊戲書 第一輯（2冊）": "翻開小機關就能進入角色扮演情境，讓孩子用遊戲練習生活英文與表達。",
  "Twinkle, Twinkle, Little Star 兒童經典歌謠有聲書": "經典童謠結合朗讀、歌唱、伴奏與穿線遊戲板，像小小行動音響一樣陪孩子外出聆聽。",
  "Jane Foster's 互動硬頁操作書 第一輯（2冊）": "翻、拉、推的硬頁機關讓孩子主動操作，從生活主題遊戲中自然接觸英文。",
  "Jane Foster's 互動硬頁操作書 第二輯（2冊）": "延續 Jane Foster 的互動玩法，讓孩子在耐翻硬頁與小機關中反覆探索、邊玩邊讀。",
  "Little Skill Seekers 認知學習練習本（6冊）": "用生活主題與小任務練習數字、配對、觀察與基礎認知，適合零碎時間陪孩子完成。",
  "100 Words to Learn_雙語遊戲圖典（2冊）": "圖像、雙語詞彙與遊戲情境一起學，從日常主題累積孩子最常用的生活字彙。",
  "NATURE & ME 三語自然聲音書": "用 100 種自然聲音與中英法三語內容，帶孩子從動物、植物到生活場景探索世界。",
  "艾瑞卡爾經典繪本": "艾瑞卡爾經典畫風搭配重複句型與點讀音檔，適合親子共讀、歌唱與反覆聆聽。",
  "JY books 英文故事繪本套組1": "以故事、歌曲與朗讀陪孩子建立英文耳朵，適合從每天短短共讀開始累積語感。",
  "幼兒英文學習繪本": "用熟悉的生活情境與簡單英文句型，讓幼兒從看圖、聽讀到開口模仿。",
  "精選音樂繪本（4冊）": "歌曲、故事、韻文與伴唱模式一次收錄，適合把英文閱讀變成每天都期待的音樂時間。",
  "經典童謠洞洞書_寶貝組（0-2歲）": "洞洞設計讓小小孩邊摸邊找，搭配經典童謠與點讀聲音，適合建立早期閱讀習慣。",
  "經典童謠洞洞書_幼幼組（2-3歲）": "透過洞洞與重複童謠帶孩子預測下一頁，兼顧手指探索、節奏感與語言模仿。",
  "The Very Hungry Caterpillar": "跟著小毛毛蟲從食物、數字到成長變化，重複句型與經典圖像很適合親子反覆共讀。",
  "Brown Bear， Brown Bear， What Do You See? 點讀繪本": "用重複問答認識動物與顏色，孩子容易跟著節奏朗讀，也能在點讀中練習聽辨。",
  "Today Is Monday 點讀繪本": "用星期與食物的重複歌謠建立時間概念，旋律與句型都很適合一起唱、一起點讀。",
  "Cleo's Alphabet Book 點讀繪本": "從字母、圖片與聲音建立字母辨識，讓孩子在故事與點讀中開始接觸英文拼讀。",
  "Dear Zoo 點讀繪本": "透過猜動物與翻頁驚喜認識動物名稱，重複句型簡單好跟讀，適合幼兒入門。",
  "Who Stole the Cookies from the Cookie Jar? 點讀繪本": "用反覆提問與角色對話帶孩子一起找出答案，適合練習聽力、記憶與英文節奏。",
  "We All Go Traveling By 點讀繪本": "跟著交通工具一路旅行，重複歌謠句型搭配點讀，適合唱讀與認識日常交通。",
  "Up Up Up 點讀繪本": "用簡單重複的上下移動情境培養方向概念，孩子能一邊看圖、一邊跟著英文節奏讀。",
  "Walking through the Jungle 點讀繪本": "跟著叢林旅程認識動物與聲音，重複句型讓孩子容易參與並建立英文語感。",
  "A Hole in the Bottom of the Sea 點讀繪本": "透過層層累加的海洋歌謠認識海底生物，節奏鮮明，適合親子一起唱讀。",
  "Cows in the Kitchen 點讀繪本": "農場動物跑進廚房的趣味情境，搭配重複句型與聲音，讓孩子在笑聲中學英文。",
  "Five Little Ducks 點讀繪本": "經典數數歌謠搭配小鴨冒險，讓孩子練習數量、跟唱與聽懂重複英文。",
  "The Wheels on the Bus 點讀繪本": "熟悉的巴士童謠結合交通情境與律動，適合唱跳、點讀與建立生活英文。",
  "Down in the Jungle 點讀繪本": "用叢林歌謠認識動物與動作，重複節奏讓孩子自然加入跟唱與模仿。",
  "Down by the Station 點讀繪本": "從車站與火車出發認識交通工具，歌謠節奏明確，適合幼兒反覆聆聽與開口唱。",
  "Dry Bones 點讀繪本": "用身體部位與節奏歌謠帶孩子邊唱邊認識英文詞彙，適合律動與親子互動。",
  "KIDsREAD 有聲積木_Talking Alphabet Blocks+自然發音遊戲字卡": "積木操作、字母發音與遊戲字卡結合，讓孩子把手部遊戲延伸到自然發音練習。",
  "TALKING ALPHABET BLOCKS 有聲積木": "用積木堆疊與點讀聲音認識字母、單字和發音，適合喜歡動手操作的孩子。",
  "小象TINO的農場攝影集 雙語繪本": "用真實農場影像認識動物與生活場景，雙語內容適合從看圖觀察延伸到對話。",
  "Kingsley 的異想世界 雙語繪本": "跟著 Kingsley 進入想像世界，以雙語故事培養孩子的理解力、想像力與表達。",
  "Copy That, Copy Cat! 仿生科學互動翻翻書": "從動物仿生與自然觀察出發，透過翻頁機關理解科學概念，適合親子一起發現答案。",
  "Math Machine 神奇數學機器": "把數數、運算與操作遊戲放進一台數學機器，讓孩子用動手玩建立數學直覺。",
  "Magic Folding Flaps 我的第一套雙向翻頁小百科": "雙向翻頁帶孩子探索生活與自然知識，透過小機關反覆找答案，閱讀更有參與感。",
  "Animal Magic-In the Ocean/In the Jungle 雙語百葉窗書（2冊）": "用百葉窗翻頁探索海洋與叢林，雙語詞彙搭配動物場景，適合邊找邊學。",
  "Sherldog Holmes 福爾摩斯與失蹤的蘭花 雙語偵探推理書": "用偵探任務帶孩子閱讀線索、觀察細節與推理，雙語故事讓閱讀更有挑戰感。",
  "Big Cities Little Foodies 雙語繪本（3冊）": "從台北、東京到香港認識城市美食，搭配雙語故事與五語點讀小卡，旅行也能帶著聽。",
  "《加斯頓的快遞任務》 點讀互動書": "跟著加斯頓完成快遞任務，透過點讀與互動機關認識生活情境、方向與解決問題。",
  "不可思議系列（立體書） 《昆蟲驚奇之旅》《木乃伊神秘之旅》": "立體紙藝把昆蟲與木乃伊主題變成立體探索，適合喜歡驚喜、細節與知識的孩子。",
  "翻玩看世界系列（翻翻書） 《著名建築》 《環球巡禮》": "翻一翻認識世界建築與不同城市，把地理知識變成一場有機關的旅行。",
  "西遊記立體書 點讀版 第2輯": "立體場景、角色音效與經典情節結合，讓孩子用互動方式認識西遊記故事。",
  "西遊記立體書 點讀版 第3輯": "延續立體機關與點讀故事，帶孩子追著角色冒險，培養理解與自主閱讀興趣。",
  "《與狗店長樂讀詩》系列硬頁操作書 - 春夏秋冬": "用四季故事、唐詩童謠與推拉轉機關，讓孩子從生活景色開始接觸古典詩詞。",
  "《與狗店長樂讀詩》系列硬頁操作書 - 遊山玩水": "把山水旅行放進硬頁操作書，透過故事朗讀、詩詞與機關感受自然之美。",
  "《與狗店長樂讀詩》系列硬頁操作書 - 交通工具": "用交通工具與旅行情境介紹詩詞，搭配朗讀、童謠與操作，古典內容更貼近日常。",
  "莉莉遊世界 地理遊戲書（3冊）": "跟著莉莉走進不同地方，用地理遊戲與互動內容認識世界、地圖與生活文化。",
  "小小職人 四語互動翻翻書（5冊）": "以太空人、廚師、消防員等職業情境帶孩子翻頁操作，國台客粵四語也能用小卡帶著走。",
  "KiDiDOC 超好玩！互動知識書 第一輯（3冊）": "把知識問答、情境故事與翻頁機關結合，孩子能一邊操作、一邊主動找答案。",
  "KiDiDOC 超好玩!互動知識書 第二輯（3冊）": "豐富音效與互動知識遊戲，讓孩子從生活問題出發，培養觀察、思考與表達。",
  "KiDiDOC 超好玩！互動知識書 第三輯（3冊）": "透過立體翻頁、情境故事與小測驗，讓知識閱讀變成可以反覆挑戰的遊戲。",
  "KiDiDOC 超好玩！互動知識書 第五輯（2冊）": "精簡的知識主題搭配點讀音效與互動機關，適合孩子自己翻閱與探索。",
  "有聲黑白卡 Visual Stimulus Talking Cards": "黑白圖卡搭配古典樂、白噪音與錄音功能，適合短時間互動，也能播放爸媽的聲音。",
  "Phonics Cards 自然發音遊戲字卡": "用字卡遊戲練習字母聲音與自然發音，適合零碎時間反覆玩，慢慢累積拼讀信心。",
  "ZOOM ZOOM ZOOM PHONICS CVC自然拼音火箭": "以火箭遊戲帶孩子練習 CVC 拼讀，從字母聲音到組合單字更有目標感。",
  "JY Phonics Readers 自然發音點讀教材": "大量自然發音讀本搭配點讀音檔，讓孩子從跟讀、拼讀到自主閱讀循序累積。",
  "Forward Phonics 自然發音 橋樑書（30冊）": "30 冊橋樑讀本提供大量重複拼讀練習，幫助孩子把自然發音用進真正的故事。",
  "Animal Phonics Readers 自然發音讀本（24冊）": "用動物故事與分級讀本練習拼讀，孩子能從喜歡的主題開始建立閱讀流暢度。",
  "Die-Cut reading_夢幻紙雕童話故事書": "紙雕立體場景讓經典童話更有沉浸感，適合喜歡細節、驚喜與故事閱讀的孩子。",
  "Start Small, Think Big_雙語自然科普繪本 第一輯（2冊）": "從自然觀察與生活問題出發，以雙語科普內容培養孩子提問、理解與探索的興趣。",
  "ㄅㄆㄇ注音學習全套（ㄅㄆㄇ故事王國+ㄅㄆㄇ商店街+拼音機器人）": "故事、商店街與拼音機器人一起練習，從認念、發音到拼讀建立完整注音基礎。",
  "ㄅㄆㄇ故事王國 注音學習套組（進階）+加購3本非點讀趣味寫字本": "用故事情境練注音，再搭配寫字本延伸手寫練習，適合幼小銜接循序累積。",
  "ㄅㄆㄇ故事王國 注音學習套組（進階）": "把注音符號放進故事與遊戲，讓孩子練習正音、認讀與拼音時更有情境。",
  "ㄅㄆㄇ 商店街 聲符篇 注音學習套裝初階（2冊）": "用商店街情境認識聲符，搭配點讀故事與遊戲，讓注音初學更生活化。",
  "小康軒拼音機器人點讀版": "拼音、正音、問答與錄音功能集合在機器人裡，讓孩子用操作遊戲打好注音基礎。",
};

const categoryHighlightPoints: Record<string, [string, string]> = {
  bilingual: ["雙語內容搭配圖像與生活情境，更容易理解", "適合親子共讀，從故事延伸詞彙與觀察力"],
  "eng-play": ["翻翻、滑動或操作機關增加參與感", "適合反覆玩，讓孩子在遊戲中自然接觸英文"],
  phonics: ["從字母聲音、拼讀到讀本循序練習", "適合建立自然發音與自主閱讀信心"],
  "jy-books": ["歌曲、朗讀與點讀一起陪孩子閱讀", "短時間也能共讀，適合建立英文語感"],
  "eric-carle": ["經典圖像搭配重複句型，孩子容易跟讀", "適合親子共讀、歌唱與反覆點讀"],
  "talking-blocks": ["把聲音互動放進堆疊與操作遊戲", "邊動手邊辨識字母、單字與發音"],
  "eng-story": ["用圖像故事引導孩子聽讀英文", "適合從每天短短共讀開始累積閱讀信心"],
  phonetic: ["把發音練習放進故事、遊戲或問答", "適合幼小銜接，反覆練習更有成就感"],
  kididoc: ["知識內容搭配翻頁機關與互動音效", "鼓勵孩子自己找答案、觀察與思考"],
  "zh-play": ["立體場景或操作機關讓故事更有參與感", "適合邊玩邊理解內容，培養手眼協調"],
  "geo-science": ["把自然、地理與生活知識變成互動探索", "適合親子一起討論，從遊戲延伸學習"],
  poetry: ["朗讀、童謠與操作機關一起認識詩詞", "讓古典內容更好聽、好懂，也更容易記住"],
  music: ["歌曲、音效或錄音功能帶來即時回饋", "適合短時間互動、安撫與日常陪伴"],
};

function getCatalogHighlights(title: string, category: string, description: string): string[] {
  if (title.includes("Goodnight")) return [
    "夜燈與恐龍角色營造安心的睡前儀式",
    "故事與抱枕增加陪伴感，適合睡前共讀",
    "用溫柔節奏陪孩子反覆聆聽、慢慢入睡",
  ];
  if (title.includes("Busy Day")) return [
    "六大生活場景，孩子可以在畫面裡找一找",
    "翻翻機關搭配點讀音效，互動感更高",
    "情境對話豐富，適合反覆共讀與探索",
  ];
  if (title.includes("IMAGINE IF") || title.includes("Flip Flap") || title.includes("Press-out") || title.includes("Look, Find") || title.includes("LIFT-THE-FLAP")) return [
    description,
    "翻、拉、滑動或拼組，讓孩子能主動操作",
    "在遊戲中練習觀察、專注與手眼協調",
  ];
  if (title.includes("Twinkle")) return [
    "經典童謠結合朗讀、歌唱與伴奏",
    "穿線遊戲板搭配點讀，像小小行動音響",
    "坐車、外出或安撫時都能陪孩子聆聽",
  ];
  if (title.includes("Jane Foster")) return [
    "翻、拉、推機關讓孩子主動操作",
    "硬頁設計耐翻耐玩，適合反覆閱讀",
    "把生活英文放進遊戲，邊玩邊建立語感",
  ];
  if (title.includes("NATURE & ME")) return [
    "中英法三語內容，陪孩子開始多語學習",
    "100 種自然聲音，點一點就能探索",
    "從動物、植物到生活場景，邊聽邊認識世界",
  ];
  if (title.includes("Very Hungry")) return [
    "跟著小毛毛蟲認識食物、數字與成長變化",
    "重複句型朗朗上口，孩子容易跟著讀",
    "經典圖像適合親子共讀與反覆點讀",
  ];
  if (title.includes("Brown Bear")) return [
    "用重複問答認識動物與顏色",
    "節奏明確，孩子容易跟著朗讀與聽辨",
    "適合從熟悉句型開始累積英文語感",
  ];
  if (title.includes("Today Is Monday")) return [
    "用星期與食物的重複歌謠建立時間概念",
    "旋律簡單，適合一起唱、一起點讀",
    "在歌謠節奏中練習記憶與英文句型",
  ];
  if (title.includes("KiDiDOC")) return [
    "知識問答、翻頁機關與豐富音效一起探索",
    "從生活問題出發，鼓勵孩子自己找答案",
    "適合反覆挑戰，培養觀察、思考與表達",
  ];
  const points = categoryHighlightPoints[category] ?? ["點讀內容搭配互動設計，增加閱讀參與感", "適合依孩子興趣反覆探索與共讀"];
  return [description, ...points];
}

// 先讓其他熱門商品出現，再接續 CJ 特別推薦已介紹過的四本書。
const popularProductTitles = [
  "JY Phonics Readers 自然發音點讀教材",
  "Phonics Cards 自然發音遊戲字卡",
  "Animal Phonics Readers 自然發音讀本（24冊）",
  "艾瑞卡爾經典繪本",
  "Goodnight, Baby Dinosaurs 小恐龍晚安魔法 - 夜燈書 + 小暴龍抱枕",
  "100 Words to Learn_雙語遊戲圖典（2冊）",
];
const popularProductRank = new Map(popularProductTitles.map((title, index) => [title, index]));

// 表單抓回的 78 筆商品獨立維護，避免誤混入另一個上誼書單頁面的資料。
const formProducts: CjProduct[] = kidsreadFormCatalog.map((item) => {
  const categoryLabel = formCategoryLabels[item.category] ?? "KIDsREAD 團購商品";
  const recommendation = recommendationDetailsByFormTitle.get(item.title);
  const outdoorHighlight = outdoorHighlightsByFormTitle.get(item.title);
  const highlightDetails = recommendation ?? outdoorHighlight;
  return {
    title: item.title,
    description: recommendation?.description ?? catalogBookDescriptions[item.title] ?? getCatalogRecommendation(item.title, item.category),
    age: recommendation?.age ?? getCatalogAge(item.title, item.category),
    price: item.price,
    category: item.category as CategoryKey,
    tags: highlightDetails?.tags ?? [categoryLabel],
    image: item.image,
    soldOut: item.title.includes("JY Phonics Readers"),
    highlights: highlightDetails?.highlights ?? getCatalogHighlights(item.title, item.category, catalogBookDescriptions[item.title] ?? getCatalogRecommendation(item.title, item.category)),
    highlightNote: highlightDetails?.highlightNote,
  };
});

// KIDsREAD 導購頁只使用本次 KIDsREAD 團購已核對的商品資料，並把熱門商品排在前面。
const kidsreadCatalog: CjProduct[] = [...formProducts].sort((a, b) => {
  const rankA = popularProductRank.get(a.title) ?? Number.MAX_SAFE_INTEGER;
  const rankB = popularProductRank.get(b.title) ?? Number.MAX_SAFE_INTEGER;
  return rankA - rankB;
});

function ProductCard({ product }: { product: CjProduct }) {
  return (
    <article className={`product-card${product.soldOut ? " is-sold-out" : ""}`}>
      <div className="product-art">
        {product.discount && <span className="product-discount promo-chip">{product.discount}</span>}
        {product.soldOut && <span className="sold-out-badge">已售完</span>}
        {product.lowStock && !product.soldOut && <span className="low-stock-badge">數量極低・即將完售</span>}
        <RemoteImage src={product.image} alt={product.title} />
      </div>
      <div className="product-body">
        <div className="product-tags"><span>{product.age}</span>{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <h3>{product.title}</h3>
        {product.highlights ? (
          <>
            <ul className="product-highlights">{product.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            {product.highlightNote && <p className="product-highlight-note">{product.highlightNote}</p>}
          </>
        ) : <p>{product.description}</p>}
        <div className="product-bottom product-bottom-cart-only"><CartLink productTitle={product.title} label={product.title + " 前往團購表單"} disabled={product.soldOut} /></div>
      </div>
    </article>
  );
}

function BundleCard({ bundle }: { bundle: (typeof bundles)[number] }) {
  return (
    <a className="bundle-card external-link" href={getGroupBuyItemUrl(bundle.title)} target="_blank" rel="noreferrer" aria-label={bundle.title + " 前往套組"}>
      <RemoteImage src={bundle.image} alt={bundle.title} />
      <span className="bundle-discount">{bundle.discount}</span>
      <div className="bundle-card-body">
        <span className="bundle-age">{bundle.age}</span>
        <h3>{bundle.title}</h3>
        <ul className="bundle-list">{bundle.items.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="bundle-footer"><strong className="bundle-price">{bundle.price}</strong><span className="bundle-cart" aria-hidden="true"><ShoppingCart /></span></div>
      </div>
    </a>
  );
}

const DESKTOP_INITIAL_COUNT = 8;
const MOBILE_INITIAL_COUNT = 4;
const LOAD_MORE_STEP = 8;

function subscribeMobileQuery(onStoreChange: () => void) {
  const media = window.matchMedia("(max-width: 620px)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 620px)").matches;
}

function getMobileServerSnapshot() {
  return false;
}

export default function CjhouseReadingGuide() {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [age, setAge] = useState("all");
  const [query, setQuery] = useState("");
  const [loadMoreState, setLoadMoreState] = useState<{ key: string; extra: number }>({ key: "", extra: 0 });
  const [activeBundleIndex, setActiveBundleIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<(typeof videos)[number] | null>(null);
  const bundleGridRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useSyncExternalStore(subscribeMobileQuery, getMobileSnapshot, getMobileServerSnapshot);
  const filterKey = `${age}|${category}|${query}`;
  const extraLoaded = loadMoreState.key === filterKey ? loadMoreState.extra : 0;
  const initialCount = isMobile ? MOBILE_INITIAL_COUNT : DESKTOP_INITIAL_COUNT;
  const visibleCount = initialCount + extraLoaded;

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  const handleBundleScroll = () => {
    const container = bundleGridRef.current;
    if (!container) return;
    const cards = Array.from(container.children) as HTMLElement[];
    if (!cards.length) return;
    const scrollCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Infinity;
    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - scrollCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });
    setActiveBundleIndex(closestIndex);
  };

  const scrollToBundle = (index: number) => {
    const container = bundleGridRef.current;
    if (!container) return;
    const target = container.children[index] as HTMLElement | undefined;
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    setActiveBundleIndex(index);
  };

  const catalog = useMemo(() => {
    const unique = new Map<string, CjProduct>();
    kidsreadCatalog.forEach((item) => unique.set(item.title, item));
    return [...unique.values()];
  }, []);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return catalog.filter((product) => {
      const matchCategory = category === "all" || product.category === category;
      const matchAge = age === "all" || product.age.includes(age);
      const searchableText = [
        product.title,
        product.description,
        product.age,
        product.tags.join(" "),
        product.highlights?.join(" ") ?? "",
      ].join(" ").toLowerCase();
      const matchQuery = !normalized || searchableText.includes(normalized);
      return matchCategory && matchAge && matchQuery;
    });
  }, [age, catalog, category, query]);

  const ericProducts = catalog.filter((product) => product.category === "eric-carle").slice(0, 4);
  const reasonSummaries = [
    "0 歲繪本、科普到學科，英文教材尤其多元",
    "英文、中文、注音、日文與台語都能選",
    "普通繪本也能變成專屬點讀書",
    "細膩收音，陪孩子建立聽力與語感",
    "故事與音樂放進小卡，隨時都能聽",
    "歌曲律動融入學習，邊玩邊熟悉語感",
  ];

  return (
    <>
      <div id="top" className="page kidsread-page">
        <div className="main-container">
        <section className="event-section" id="event">
          <div className="wrap">
            <div className="event-card">
              <div className="kidsread-hero">
                <div className="kidsread-hero-main">
                  <p className="kidsread-hero-kicker">CJHOUSE × KIDsREAD · LISTEN &amp; READ</p>
                  <h1>我們的命定點讀筆團</h1>
                  <p className="kidsread-hero-subtitle">
                    依照孩子的喜好與年齡，挑出最適合親子一起玩的點讀筆、分齡套組與繪本。
                  </p>
                  <div className="event-meta"><span>滿 2,000 元免運｜未滿運費 100 元｜無提供拆單服務</span></div>
                </div>
                <aside className="kidsread-hero-aside" aria-label="團購時間與倒數">
                  <div className="hero-schedule-list">
                    <div className="hero-schedule-row">
                      <span className="hero-schedule-label">團購時間</span>
                      <span className="date-pill">12/21 – 12/28</span>
                    </div>
                    <Countdown />
                  </div>
                </aside>
              </div>
              <div className="reason-review-grid" id="why">
                <article className="reason-panel">
                  <h3>研究了好久，為什麼我們最後依然選 KIDsREAD？</h3>
                  <div className="reason-infographic">
                    {reasons.map((reason, index) => (
                      <div className="reason-note" key={reason.title}>
                        <strong>{reason.title.replace("非常", "")}</strong>
                        <small>{reasonSummaries[index]}</small>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="bundle-section" id="bundles">
          <div className="wrap">
            <div className="section-intro unified-section-intro">
              <h2 className="section-intro-title">分齡優惠套組</h2>
              <p>套組優惠74折起！不知道要選什麼一起帶走超划算！</p>
            </div>
            <div
              className="bundle-grid"
              ref={bundleGridRef}
              onScroll={handleBundleScroll}
              aria-label="分齡優惠套組列表，手機版可左右滑動切換"
            >
              {bundles.map((bundle) => <BundleCard key={bundle.title} bundle={bundle} />)}
            </div>
            <div className="bundle-swiper-dots" role="tablist" aria-label="切換分齡優惠套組">
              {bundles.map((bundle, index) => (
                <button
                  key={bundle.title}
                  type="button"
                  role="tab"
                  aria-selected={activeBundleIndex === index}
                  aria-label={`查看 ${bundle.title}`}
                  className={activeBundleIndex === index ? "bundle-dot is-active" : "bundle-dot"}
                  onClick={() => scrollToBundle(index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="rank-section" id="recommendations">
          <div className="wrap">
            <div className="section-intro unified-section-intro">
              <h3 className="section-intro-title">CJ特別推薦</h3>
              <p>我們特別選了自己喜歡的風格＋適合歐里程度的幾本書，經過幾個月的使用，歐里也很喜歡！</p>
            </div>
            <div className="cj-recommend-grid" aria-label="CJ推薦單本書籍">
              {recommendations.map((product, index) => {
                const demoVideo = videos[index];
                return (
                  <article className="cj-recommend-card" key={product.title}>
                    <div className="cj-recommend-visual">
                      <RemoteImage src={product.image} alt={product.title} />
                      <span className="cj-recommend-badge">★ CJ推薦 #{index + 1}</span>
                    </div>
                    <div className="cj-recommend-body">
                      <h4>{product.title}</h4>
                      <div className="cj-recommend-tags"><span>{product.age}</span>{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                      {product.highlights ? (
                        <ul className="cj-recommend-highlights">
                          {product.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                        </ul>
                      ) : <p>{product.description}</p>}
                      <div className="cj-recommend-footer">
                        {demoVideo && (
                          <button
                            type="button"
                            className="cj-video-trigger"
                            onClick={() => setActiveVideo(demoVideo)}
                          >
                            <Play aria-hidden="true" />
                            <span>點我看示範影片</span>
                          </button>
                        )}
                        <CartLink label={product.title + " 前往團購表單"} productTitle={product.title} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section shop-section" id="shop">
          <div className="wrap">
            <div className="section-head"><h2>分類選書</h2></div>
            <div className="shop-toolbar">
              <label className="search" aria-label="搜尋商品"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋商品名稱（中文或英文）…" /></label>
            </div>
            <div className="filter-panel" aria-label="商品篩選">
              <div className="filter-group">
                <h3><span>①</span>孩子幾歲？</h3>
                <div className="filters">
                  {[{ key: "all", label: "全部年齡" }, { key: "0–2", label: "0–2 歲" }, { key: "2–4", label: "2–4 歲" }, { key: "5+", label: "5 歲以上" }].map((item) => (
                    <button type="button" className={age === item.key ? "pill active" : "pill"} onClick={() => setAge(item.key)} key={item.key}>{item.label}</button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h3><span>②</span>分類</h3>
                <div className="filters">
                  {categoryFilters.map((item) => (
                    <button type="button" key={item.key} className={category === item.key ? "pill active" : "pill"} onClick={() => setCategory(item.key)}>{item.label}</button>
                  ))}
                </div>
              </div>
            </div>
            <p className="result-count" aria-live="polite">
              {filteredProducts.length > visibleCount
                ? `目前顯示 ${Math.min(visibleCount, filteredProducts.length)} / ${filteredProducts.length} 本單品`
                : `目前顯示 ${filteredProducts.length} 本單品`}
            </p>
            {category === "eric-carle" && (
              <div className="eric-feature" aria-label="JY Books Eric Carle 爺爺系列">
                <div className="eric-poster-wrap"><RemoteImage src="/cjhouse/eric-carle-poster.png" alt="JY Books Eric Carle 爺爺系列介紹" className="eric-poster" /></div>
                <div className="eric-products">
                  <div className="eric-products-head"><h3>Eric Carle 經典點讀繪本</h3><p>兩欄排列・依年齡挑選</p></div>
                  <div className="eric-product-grid">
                    {ericProducts.map((product) => <ProductCard product={product} key={product.title} />)}
                  </div>
                </div>
              </div>
            )}
            <div className="product-grid">
              {filteredProducts.slice(0, visibleCount).map((product) => <ProductCard product={product} key={product.title} />)}
            </div>
            {filteredProducts.length > visibleCount && (
              <div className="product-show-more-wrap">
                <button
                  className="product-show-more"
                  type="button"
                  onClick={() =>
                    setLoadMoreState({
                      key: filterKey,
                      extra: extraLoaded + LOAD_MORE_STEP,
                    })
                  }
                >
                  載入更多書籍（再顯示 {Math.min(LOAD_MORE_STEP, filteredProducts.length - visibleCount)} 本・剩餘 {filteredProducts.length - visibleCount} 本）
                </button>
              </div>
            )}
            {filteredProducts.length === 0 && <p className="empty-results">找不到符合的書，換個中文、英文或分類關鍵字試試看。</p>}
          </div>
        </section>

        <section className="section download" id="expand">
          <div className="wrap">
            <div className="section-head"><h2>點讀筆擴充</h2></div>
            <div className="download-cards" aria-label="點讀筆擴充教學">
              <article className="step step-unified">
                <div className="step-head">
                  <div className="step-no">1</div>
                  <h3>怎麼把音檔放進點讀筆內？</h3>
                </div>
                <p>下載對應音檔後，依照教材說明存入點讀筆或記憶卡。</p>
                <div className="step-resource">
                  <div className="resource-label">官方示範影片・如何新增點讀音檔？</div>
                  <div className="resource-frame">
                    <iframe
                      src="https://www.youtube.com/embed/KmwIM4ELHJM?rel=0"
                      title="KIDsREAD 如何新增點讀音檔教學"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>
              </article>

              <article className="step step-unified">
                <div className="step-head">
                  <div className="step-no">2</div>
                  <h3>怎麼自己錄音在貼紙上？</h3>
                </div>
                <p>使用錄音貼紙功能，把爸媽的聲音錄進貼紙裡。</p>
                <div className="step-resource">
                  <div className="resource-label">CJHOUSE 示範影片・我的點讀筆操作示範</div>
                  <div className="recording-demo-grid" aria-label="錄音貼紙示範影片">
                    {recordingVideos.map((video) => (
                      <article className="recording-demo" key={video.title}>
                        <video className="resource-video" controls playsInline preload="metadata" poster={video.image} aria-label={video.title}>
                          <source src={video.videoSrc} type="video/mp4" />
                        </video>
                        <strong>{video.title}</strong>
                        <small>{video.subtitle}</small>
                      </article>
                    ))}
                  </div>
                </div>
              </article>

              <article className="step step-unified">
                <div className="step-head">
                  <div className="step-no">3</div>
                  <h3>怎麼找到現成的音檔呢？</h3>
                </div>
                <p>依照書名查找官方音檔與下載入口，開啟試算表查看完整清單。</p>
                <div className="step-resource">
                  <div className="resource-label">官方音檔清單</div>
                  <a
                    className="resource-link"
                    href="https://docs.google.com/spreadsheets/d/1lN4j9oOIauiG-XOGSbBgkRVLflr5rTqA/edit?gid=358290917#gid=358290917"
                    target="_blank"
                    rel="noreferrer"
                  >
                    開啟音檔清單
                  </a>
                </div>
              </article>
            </div>
            <a className="more-questions-link" href={FAQ_URL} target="_blank" rel="noreferrer">更多相關問題 →</a>
          </div>
        </section>

          <p className="kidsread-disclaimer">
            分類選書依本次團購表整理；最新品項、價格與庫存以團購表最新資訊為準。
          </p>
        </div>
        {activeVideo && (
        <div
          className="video-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="video-modal-dialog">
            <div className="video-modal-header">
              <div className="video-modal-heading">
                <h4 id="video-modal-title">{activeVideo.title}</h4>
                <small>{activeVideo.subtitle}</small>
              </div>
              <button
                type="button"
                className="video-modal-close"
                onClick={() => setActiveVideo(null)}
                aria-label="關閉示範影片"
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <div className="video-modal-body">
              <video
                key={activeVideo.videoSrc}
                className="video-modal-player"
                controls
                autoPlay
                playsInline
                preload="metadata"
                poster={activeVideo.image}
                aria-label={activeVideo.title + " 示範影片"}
              >
                <source src={activeVideo.videoSrc} type="video/mp4" />
              </video>
            </div>
            </div>
          </div>
        )}
      </div>
      <FloatingGroupbuyBtn />
    </>
  );
}
