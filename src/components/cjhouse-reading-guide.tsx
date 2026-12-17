"use client";

import { useEffect, useMemo, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { PICTURE_BOOKS } from "@/data/picture-books";
import type { Book } from "@/types";
import "./cjhouse-reading-guide.module.css";

const FORM_URL = "https://p2.groupbuyforms.tw/q23h9";

type CategoryKey =
  | "all"
  | "bilingual"
  | "eng-play"
  | "phonics"
  | "jy-books"
  | "eric-carle"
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
  },
  {
    title: "Jane Foster's 互動硬頁操作書",
    description: "翻、拉、推的互動機關，讓孩子一邊操作、一邊接觸英文。",
    age: "0–2 歲",
    price: "NT$799",
    category: "eng-play",
    tags: ["互動硬頁書", "翻拉推機關"],
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/38/288/38f7af4f7a0b45d9a8c2c49e86eb389f.jpg",
  },
  {
    title: "Look, Find & Slide! 躲貓貓滑塊遊戲書",
    description: "一邊滑動、一邊找找看，讓孩子在遊戲中發現英文。",
    age: "0–2 歲",
    price: "NT$1,100",
    category: "eng-play",
    tags: ["滑塊遊戲書", "找找看"],
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/d2/288/d2ce3af1f7054aa7a065056ebf67185a.jpg",
  },
  {
    title: "Busy Day 找找遊戲翻翻書",
    description: "翻翻、找找、點讀都有不同音效，讓孩子反覆探索也不無聊。",
    age: "2–4 歲",
    price: "NT$760",
    category: "eng-play",
    tags: ["找找遊戲", "翻翻書"],
    image: "https://cdn.groupbuyforms.com/upload/images/vcf/c8/288/c8198d7b3d9249c586a575060d01ecd6.jpg",
  },
];

const videos = [
  { title: "NATURE & ME", subtitle: "三語自然聲音書示範", image: recommendations[0].image },
  { title: "Jane Foster's", subtitle: "互動硬頁書示範", image: recommendations[1].image },
  { title: "Look, Find & Slide!", subtitle: "躲貓貓滑塊示範", image: recommendations[2].image },
  { title: "Busy Day", subtitle: "找找翻翻書示範", image: recommendations[3].image },
];

const reasons = [
  { title: "教材資源非常豐富", items: ["合作出版社多元", "0 歲繪本", "科普讀物", "學科教材"], note: "英文教材尤其豐富" },
  { title: "支援多種語言", items: ["美式英語", "繁體中文", "注音", "日文", "台語"] },
  { title: "錄音貼紙超實用", items: ["普通繪本也能變成點讀書", "同一張貼紙裡可有英中文爸媽音"] },
  { title: "音質清楚、收音細膩", items: ["建立聽力與語感", "清楚自然聲音很重要"] },
  { title: "外出攜帶很方便", items: ["故事音樂放進點讀小卡", "搭車、吃飯、旅行隨點隨聽"] },
  { title: "教材融入音樂", items: ["歌曲律動學習前的教材", "邊玩邊熟悉語感"] },
];

const reviews = [
  "一歲半開始接觸四國語言與自然發音系列後，她幾乎每天都會主動點讀，還愛上反問功能，從動物、車車到顏色都能專心探索。",
  "Busy Day 隨手一點就有不同音效，每次都有新發現，孩子覺得很有趣。",
  "一支筆就能搭配各種書籍與教材，親子一起玩很投入；熟悉操作後，孩子也能自己點讀。",
  "教材很多元，不同年齡都能找到適合的內容；錄音貼紙還能讓家裡的書變成點讀書。",
  "最喜歡 Jane Foster’s 互動硬頁書，翻、拉、推的機關讓孩子邊玩邊讀，互動感十足。",
];

// 固定一組打散後的順序，讓每次瀏覽都不像制式清單，同時確保 SSR
// 與瀏覽器第一次 render 使用相同內容，不會造成 hydration mismatch。
const shuffledReviews = [reviews[2], reviews[4], reviews[1], reviews[3], reviews[0]];


function RemoteImage({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  if (!src) return <div className="product-placeholder">封面確認中</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={className} />;
}
function CartLink({ label = "前往團購表單" }: { label?: string }) {
  return (
    <a className="buy-link" href={FORM_URL} target="_blank" rel="noreferrer" aria-label={label} title={label}>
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
    return <div className="countdown-bar"><span className="countdown-label">{state.label}</span><strong className="countdown-ended">謝謝支持 💛</strong></div>;
  }

  const values = state ? state.values.map((value, index) => index === 0 ? String(value) : String(value).padStart(2, "0")) : ["--", "--", "--", "--"];
  const labels = ["天", "時", "分", "秒"];

  return (
    <div className="countdown-bar" aria-live="polite">
      <span className="countdown-label">{state?.label ?? "開團倒數"}</span>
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

function inferCategory(book: Book): CategoryKey {
  const haystack = (book.name + " " + book.series + " " + book.cats.join(" ")).toLowerCase();
  if (/eric|毛毛蟲|brown bear|today is monday/.test(haystack)) return "eric-carle";
  if (/jy books|dear zoo|traveling by|walking through|up up up|cows in the kitchen|five little ducks|wheels on the bus|down in the jungle|dry bones/.test(haystack)) return "jy-books";
  if (/phonics|自然發音|拼音|字母|readers/.test(haystack)) return "phonics";
  if (/注音/.test(haystack)) return "phonetic";
  if (/kididoc|知識/.test(haystack)) return "kididoc";
  if (/立體|操作|西遊記|加斯頓/.test(haystack)) return "zh-play";
  if (/詩|詩詞|狗店長/.test(haystack)) return "poetry";
  if (/音樂|童謠|聲音|talking cards/.test(haystack)) return "music";
  if (/科普|自然|地理|冒險/.test(haystack)) return "bilingual";
  if (/找找|翻翻|滑塊|互動|遊戲/.test(haystack)) return "eng-play";
  return "eng-story";
}

function toCatalogProduct(book: Book): CjProduct {
  return {
    title: book.name,
    description: book.intro || book.highlight,
    age: book.startAge || "適齡閱讀",
    price: book.pending ? "依表單" : "團購價",
    image: book.cover,
    category: inferCategory(book),
    tags: book.cats.slice(0, 2),
  };
}

const extraCatalog: CjProduct[] = [
  ...recommendations,
  {
    title: "JY Phonics Readers 自然發音點讀教材",
    description: "自然發音說唱點讀教材，結合繪本、歌曲與唸謠，循序建立拼讀感。",
    age: "5 歲以上",
    price: "NT$4,850",
    category: "phonics",
    tags: ["自然發音", "點讀教材"],
    lowStock: true,
  },
];

function ProductCard({ product }: { product: CjProduct }) {
  return (
    <article className="product-card">
      <div className="product-art">
        {product.discount && <span className="product-discount promo-chip">{product.discount}</span>}
        {product.lowStock && <span className="low-stock-badge">數量極低・即將完售</span>}
        <RemoteImage src={product.image} alt={product.title} />
      </div>
      <div className="product-body">
        <div className="product-tags"><span>{product.age}</span>{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <h3>{product.title}</h3>
        {product.highlights ? (
          <>
            <ul className="product-highlights">{product.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="product-highlight-note">{product.highlightNote}</p>
          </>
        ) : <p>{product.description}</p>}
        <div className="product-bottom"><strong className="price">{product.price}</strong><CartLink label={product.title + " 前往團購表單"} /></div>
      </div>
    </article>
  );
}

function BundleCard({ bundle }: { bundle: (typeof bundles)[number] }) {
  return (
    <a className="bundle-card external-link" href={FORM_URL} target="_blank" rel="noreferrer" aria-label={bundle.title + " 前往套組"}>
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

export default function CjhouseReadingGuide() {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [age, setAge] = useState("all");
  const [query, setQuery] = useState("");

  const catalog = useMemo(() => {
    const fromBooks = PICTURE_BOOKS.map(toCatalogProduct);
    const unique = new Map<string, CjProduct>();
    [...extraCatalog, ...fromBooks].forEach((item) => unique.set(item.title, item));
    return [...unique.values()];
  }, []);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return catalog.filter((product) => {
      const matchCategory = category === "all" || product.category === category;
      const matchAge = age === "all" || product.age.includes(age);
      const matchQuery = !normalized || (product.title + " " + product.description + " " + product.tags.join(" ")).toLowerCase().includes(normalized);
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
    <main id="top" className="page">
      <div className="main-container">
        <section className="hero-banner" aria-label="親子點讀閱讀主視覺">
          <RemoteImage src="/cjhouse/hero-banner.png" alt="繪本、點讀筆與故事小卡的親子閱讀情境" />
          <div className="hero-banner-copy">CJHOUSE × KIDsREAD</div>
        </section>

        <section className="event-section" id="event">
          <div className="wrap">
            <div className="event-card">
              <h2>我們的命定點讀筆團</h2>
              <p className="event-subtitle">依照孩子的喜好選擇適合的書籍 <span className="date-pill">12/21–12/28</span></p>
              <div className="event-meta"><span>滿 2,000 元免運｜未滿運費 100 元｜無提供拆單服務</span></div>
              <Countdown />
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
                <article className="review-panel">
                  <div className="review-stars">★★★★★</div>
                  <h3>好評推薦</h3>
                  <p className="review-intro">家長實際使用後的點讀日常，整理成幾則小小分享。</p>
                  <div className="review-list">
                    {shuffledReviews.map((review, index) => (
                      <article className="review-bubble" key={review}>
                        <span className="review-bubble-label">家長分享 0{index + 1}</span>
                        <p>{review}</p>
                      </article>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="bundle-section" id="bundles">
          <div className="wrap">
            <h2 className="bundle-section-title">分齡優惠套組</h2>
            <div className="bundle-grid">{bundles.map((bundle) => <BundleCard key={bundle.title} bundle={bundle} />)}</div>
          </div>
        </section>

        <section className="rank-section" id="recommendations">
          <div className="wrap">
            <div className="cj-special-head"><h3>✨ CJ特別推薦!!</h3></div>
            <div className="cj-feature-layout">
              <div className="cj-recommend-column">
                <div className="cj-recommend-grid" aria-label="CJ推薦單本書籍">
                  {recommendations.map((product, index) => (
                    <article className="cj-recommend-card" key={product.title}>
                      <div className="cj-recommend-visual">
                        <RemoteImage src={product.image} alt={product.title} />
                        <span className="cj-recommend-badge">★ CJ推薦 #{index + 1}</span>
                      </div>
                      <div className="cj-recommend-body">
                        <h4>{product.title}</h4>
                        <div className="cj-recommend-tags">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                        <p>{product.description}</p>
                        <div className="cj-recommend-footer"><strong className="cj-recommend-price">{product.price}</strong><CartLink label={product.title + " 前往團購表單"} /></div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="cj-demo-wrap">
                <div className="cj-demo-heading"><h4>示範影片</h4><p>先看實際操作，再挑適合孩子的書。</p></div>
                <div className="cj-demo-grid" aria-label="商品示範影片">
                  {videos.map((video) => (
                    <article className="cj-demo-card" key={video.title}>
                      <div className="cj-demo-frame"><RemoteImage src={video.image} alt={video.title + " 示範影片預覽"} /><span className="cj-demo-play">▶</span></div>
                      <strong>{video.title}</strong><small>{video.subtitle}</small>
                    </article>
                  ))}
                </div>
              </div>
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
            <p className="result-count" aria-live="polite">目前顯示 {filteredProducts.length} 本單品</p>
            {category === "eric-carle" && (
              <div className="eric-feature" aria-label="JY Books Eric Carle 爺爺系列">
                <div className="eric-poster-wrap"><RemoteImage src="/cjhouse/eric-carle-poster.png" alt="JY Books Eric Carle 爺爺系列介紹" className="eric-poster" /></div>
                <div className="eric-products">
                  <div className="eric-products-head"><h3>Eric Carle 經典點讀繪本</h3><p>兩欄排列・依年齡挑選</p></div>
                  <div className="eric-product-grid">
                    {ericProducts.map((product) => <ProductCard product={{ ...product, highlights: ["The Very Hungry Caterpillar", "Brown Bear, Brown Bear, What Do You See?", "Today Is Monday"], highlightNote: "三本經典一次擁有！" }} key={product.title} />)}
                  </div>
                </div>
              </div>
            )}
            <div className="product-grid">
              {filteredProducts.map((product) => <ProductCard product={product} key={product.title} />)}
            </div>
          </div>
        </section>

        <section className="section download" id="expand">
          <div className="wrap">
            <div className="section-head"><h2>點讀筆擴充</h2></div>
            <div className="steps">
              <article className="step"><div className="step-no">1</div><h3>怎麼把音檔放進點讀筆內？</h3><p>下載對應音檔後，依照教材說明存入點讀筆或記憶卡。</p></article>
              <article className="step"><div className="step-no">2</div><h3>怎麼自己錄音在貼紙上？</h3><p>使用錄音貼紙功能，把爸媽的聲音錄進貼紙裡。</p></article>
              <article className="step"><div className="step-no">3</div><h3>怎麼找到現成的音檔呢？</h3><p>依商品名稱找到官方音檔與下載入口，之後再補上連結。</p></article>
            </div>
            <div className="resource-grid" aria-label="點讀筆擴充影音與連結">
              <article className="resource-card">
                <div className="resource-label">官方示範影片</div>
                <h3>如何新增點讀音檔？</h3>
                <div className="resource-frame"><iframe src="https://www.youtube.com/embed/KmwIM4ELHJM?rel=0" title="KIDsREAD 如何新增點讀音檔教學" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
              </article>
              <article className="resource-card">
                <div className="resource-label">CJHOUSE 示範影片</div>
                <h3>我的點讀筆操作示範</h3>
                <div className="resource-placeholder" aria-label="自己的錄影待上傳"><strong>影片待上傳</strong><small>之後放入你的錄影</small></div>
              </article>
              <article className="resource-card">
                <div className="resource-label">官方音檔清單</div>
                <h3>找到現成音檔與下載入口</h3>
                <p className="resource-copy">依照書名查找對應音檔，開啟試算表查看完整清單。</p>
                <a className="resource-link" href="https://docs.google.com/spreadsheets/d/1lN4j9oOIauiG-XOGSbBgkRVLflr5rTqA/edit?gid=358290917#gid=358290917" target="_blank" rel="noreferrer">開啟音檔清單</a>
              </article>
            </div>
          </div>
        </section>

        <section className="bottom-cta">
          <div className="wrap bottom-cta-inner">
            <div><h2>KIDsREAD × CJHOUSE 專屬團購</h2><p>選好商品直接前往表單；回來時會保留剛剛的瀏覽位置。</p></div>
            <a className="primary-cta external-link" href={FORM_URL} target="_blank" rel="noreferrer">前往下單 →</a>
          </div>
        </section>
      </div>
      <footer><div className="wrap footer-inner"><div className="footer-note"><strong>KIDsREAD × CJHOUSE</strong><br />分類選書依本次團購表整理；價格與庫存以團購表最新資訊為準。</div><div>© CJHOUSE 導購頁</div></div></footer>
      <a className="floating-cta external-link" href={FORM_URL} target="_blank" rel="noreferrer">前往團購表單</a>
    </main>
  );
}
