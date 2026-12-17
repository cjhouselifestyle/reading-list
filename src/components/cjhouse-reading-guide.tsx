"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Play, Search, ShoppingCart, Sparkles, Star } from "lucide-react";
import { PICTURE_BOOKS } from "@/data/picture-books";
import type { Book } from "@/types";
import moduleStyles from "./cjhouse-reading-guide.module.css";

// The project's Tailwind/Turbopack CSS rule emits this stylesheet with plain
// class selectors, while the CSS Module runtime can be undefined during the
// server render. Keep the stylesheet import for bundling and gracefully fall
// back to the plain class name so the page remains styled in both environments.
const styles = new Proxy((moduleStyles ?? {}) as Record<string, string>, {
  get(target, property: string) {
    return target[property] ?? property;
  },
});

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
  if (!src) return <div className={`${styles.imagePlaceholder} ${className ?? ""}`}>封面確認中</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={className} />;
}

function CartLink({ label = "前往團購表單" }: { label?: string }) {
  return (
    <a className={styles.cartLink} href={FORM_URL} target="_blank" rel="noreferrer" aria-label={label} title={label}>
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

  if (!state) return <div className={styles.countdownShell}><span>開團倒數</span><strong>-- 天 -- 時 -- 分 -- 秒</strong></div>;
  if (state.label === "本團已結束") return <div className={styles.countdownShell}><span>{state.label}</span><strong>謝謝支持 💛</strong></div>;

  return (
    <div className={styles.countdownShell} aria-live="polite">
      <span>{state.label}</span>
      <div className={styles.countdownUnits}>
        {["天", "時", "分", "秒"].map((label, index) => (
          <div className={styles.countdownUnit} key={label}>
            <strong key={`${label}-${state.values[index]}`} className={styles.flipNumber}>{index === 0 ? state.values[index] : String(state.values[index]).padStart(2, "0")}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function inferCategory(book: Book): CategoryKey {
  const haystack = `${book.name} ${book.series} ${book.cats.join(" ")}`.toLowerCase();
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
    <article className={styles.productCard}>
      <div className={styles.productVisual}>
        {product.discount && <span className={styles.discountBadge}>{product.discount}</span>}
        {product.lowStock && <span className={styles.lowStockBadge}>數量極低・即將完售</span>}
        <RemoteImage src={product.image} alt={product.title} className={styles.productImage} />
      </div>
      <div className={styles.productBody}>
        <div className={styles.tagRow}><span>{product.age}</span>{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <h3>{product.title}</h3>
        {product.highlights ? (
          <>
            <ul className={styles.highlightList}>{product.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className={styles.highlightNote}>{product.highlightNote}</p>
          </>
        ) : <p>{product.description}</p>}
        <div className={styles.productFooter}><strong>{product.price}</strong><CartLink label={`${product.title} 前往團購表單`} /></div>
      </div>
    </article>
  );
}

function BundleCard({ bundle }: { bundle: (typeof bundles)[number] }) {
  return (
    <article className={styles.bundleCard}>
      <div className={styles.bundleVisual}>
        <RemoteImage src={bundle.image} alt={bundle.title} className={styles.bundleImage} />
        <span className={styles.discountBadge}>{bundle.discount}</span>
      </div>
      <div className={styles.bundleBody}>
        <span className={styles.agePill}>{bundle.age}</span>
        <h3>{bundle.title}</h3>
        <ul className={styles.bundleList}>{bundle.items.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className={styles.bundleFooter}><strong>{bundle.price}</strong><CartLink label={`${bundle.title} 前往套組`} /></div>
      </div>
    </article>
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
      const matchQuery = !normalized || `${product.title} ${product.description} ${product.tags.join(" ")}`.toLowerCase().includes(normalized);
      return matchCategory && matchAge && matchQuery;
    });
  }, [age, catalog, category, query]);

  const ericProducts = catalog.filter((product) => product.category === "eric-carle").slice(0, 4);

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <section className={styles.heroBanner} aria-label="親子點讀閱讀主視覺">
          <RemoteImage src="/cjhouse/hero-banner.png" alt="繪本、點讀筆與故事小卡的親子閱讀情境" className={styles.heroImage} />
          <div className={styles.heroBannerCopy}>CJHOUSE × KIDsREAD</div>
        </section>

        <section className={styles.eventSection} id="event">
          <div className={styles.wrap}>
            <div className={styles.eventCard}>
              <div className={styles.eventCopy}>
                <p className={styles.eyebrow}>CJHOUSE × KIDsREAD</p>
                <h1>我們的命定點讀筆團</h1>
                <p className={styles.subtitle}>依照孩子的喜好選擇適合的書籍 <span>12/21–12/28</span></p>
                <p className={styles.meta}>滿 2,000 元免運｜未滿運費 100 元｜無提供拆單服務</p>
              </div>
              <Countdown />
            </div>
          </div>
        </section>

        <section className={styles.whyReview} id="why">
          <div className={styles.wrap}>
            <div className={styles.reasonPanel}>
              <p className={styles.kicker}>WHY KIDsREAD</p>
              <h2>研究了好久，為什麼我們最後依然選 KIDsREAD？</h2>
              <div className={styles.reasonGrid}>
                {reasons.map((reason, index) => (
                  <article className={styles.reasonCard} key={reason.title}>
                    <span className={styles.reasonNumber}>{index + 1}</span>
                    <div><h3>{reason.title}</h3><ul>{reason.items.map((item) => <li key={item}>✓ {item}</li>)}</ul>{reason.note && <strong className={styles.reasonNote}>★★★ {reason.note}</strong>}</div>
                  </article>
                ))}
              </div>
            </div>
            <div className={styles.reviewPanel}>
              <div className={styles.reviewHeading}><div><div className={styles.stars}><Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" /></div><p className={styles.kicker}>REAL FAMILY NOTES</p><h2>好評推薦</h2></div><p>家長實際使用後的點讀日常，整理成幾則小小分享。</p></div>
              <div className={styles.reviewList}>{shuffledReviews.map((review, index) => <article className={`${styles.reviewBubble} ${index % 2 ? styles.reviewRight : styles.reviewLeft}`} key={review}><span>家長分享</span><p>{review}</p></article>)}</div>
            </div>
          </div>
        </section>

        <section className={styles.bundleSection} id="bundles">
          <div className={styles.wrap}><div className={styles.sectionHeading}><div><p className={styles.kicker}>AGE BUNDLES</p><h2>分齡優惠套組</h2></div><p>先依照孩子的年齡與興趣挑選，套組內含點讀筆與主題教材。</p></div><div className={styles.bundleGrid}>{bundles.map((bundle) => <BundleCard key={bundle.title} bundle={bundle} />)}</div></div>
        </section>

        <section className={styles.cjSection} id="recommendations">
          <div className={styles.wrap}><div className={styles.sectionHeading}><div><p className={styles.kicker}>CJ SPECIAL PICKS</p><h2><Sparkles aria-hidden="true" /> CJ特別推薦</h2></div><p>四本從日常開始、很容易和孩子一起玩的點讀好書。</p></div><div className={styles.cjFeatureLayout}><div className={styles.recommendGrid}>{recommendations.map((product, index) => <article className={styles.recommendCard} key={product.title}><div className={styles.recommendVisual}><RemoteImage src={product.image} alt={product.title} className={styles.recommendImage} /><span className={styles.recommendBadge}>★ CJ推薦 #{index + 1}</span></div><div className={styles.recommendBody}><div className={styles.tagRow}><span>{product.age}</span>{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><h3>{product.title}</h3><p>{product.description}</p><div className={styles.productFooter}><strong>{product.price}</strong><CartLink label={`${product.title} 前往團購表單`} /></div></div></article>)}</div><div className={styles.videoColumn}><div className={styles.videoHeading}><h3>示範影片</h3><p>先看實際操作，再挑適合孩子的書。</p></div><div className={styles.videoGrid}>{videos.map((video) => <article className={styles.videoCard} key={video.title}><div className={styles.videoThumb}><RemoteImage src={video.image} alt={`${video.title} 示範影片預覽`} className={styles.videoImage} /><span className={styles.playButton}><Play fill="currentColor" /></span></div><strong>{video.title}</strong><small>{video.subtitle}</small></article>)}</div></div></div></div>
        </section>

        <section className={styles.shopSection} id="shop">
          <div className={styles.wrap}><div className={styles.sectionHeading}><div><p className={styles.kicker}>BOOK FINDER</p><h2>分類選書</h2></div><p>先用分類縮小範圍，再從單本書開始挑選；圖片與價格以團購頁為準。</p></div><div className={styles.shopToolbar}><label className={styles.searchBox}><Search aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋書名、主題或出版社" /></label><div className={styles.ageFilters}><span>年齡</span>{[{ key: "all", label: "全部" }, { key: "0–2", label: "0–2歲" }, { key: "2–4", label: "2–4歲" }, { key: "5+", label: "5歲以上" }].map((item) => <button type="button" className={age === item.key ? styles.filterActive : styles.filterButton} onClick={() => setAge(item.key)} key={item.key}>{item.label}</button>)}</div></div><div className={styles.categoryScroller}>{categoryFilters.map((item) => <button type="button" key={item.key} className={category === item.key ? styles.categoryActive : styles.categoryButton} onClick={() => setCategory(item.key)}>{item.label}</button>)}</div>{category === "eric-carle" && <div className={styles.ericFeature}><div className={styles.ericPoster}><RemoteImage src="/cjhouse/eric-carle-poster.png" alt="JY Books Eric Carle 爺爺系列介紹" /></div><div><div className={styles.ericHeading}><p className={styles.kicker}>ERIC CARLE CLASSICS</p><h3>艾瑞卡爾經典繪本</h3><p>三本經典一次擁有！</p></div><div className={styles.ericGrid}>{ericProducts.map((product) => <ProductCard product={{ ...product, highlights: ["The Very Hungry Caterpillar", "Brown Bear, Brown Bear, What Do You See?", "Today Is Monday"], highlightNote: "三本經典一次擁有！" }} key={product.title} />)}</div></div></div>}<div className={styles.resultMeta}>目前顯示 {filteredProducts.length} 本單品</div><div className={styles.productGrid}>{filteredProducts.map((product) => <ProductCard product={product} key={product.title} />)}</div></div>
        </section>

        <section className={styles.expandSection} id="expand">
          <div className={styles.wrap}><div className={styles.sectionHeading}><div><p className={styles.kicker}>EXPAND YOUR PEN</p><h2>點讀筆擴充</h2></div><p>把點讀筆用進日常，從下載音檔、自己錄音到找到現成資源，都整理在這裡。</p></div><div className={styles.resourceGrid}><article className={styles.resourceCard}><span>1</span><h3>怎麼把音檔放進點讀筆內？</h3><p>下載對應音檔後，依照教材說明存入點讀筆或記憶卡。</p><a href="https://www.youtube.com/embed/KmwIM4ELHJM" target="_blank" rel="noreferrer"><ExternalLink /> 官方示範影片</a></article><article className={styles.resourceCard}><span>2</span><h3>怎麼自己錄音在貼紙上？</h3><p>使用錄音貼紙功能，把爸媽的聲音錄進貼紙裡。</p><span className={styles.pendingLink}>CJHOUSE 示範影片待補</span></article><article className={styles.resourceCard}><span>3</span><h3>怎麼找到現成的音檔呢？</h3><p>依商品名稱找到官方音檔與下載入口，再補上對應連結。</p><a href="https://docs.google.com/spreadsheets/d/1lN4j9oOIauiG-XOGSbBgkRVLflr5rTqA/edit?gid=358290917#gid=358290917" target="_blank" rel="noreferrer"><ExternalLink /> 音檔整理表</a></article></div></div>
        </section>

        <section className={styles.bottomCta}><div className={styles.wrap}><div><p className={styles.kicker}>READY TO CHOOSE?</p><h2>依照孩子的喜好，挑一套剛剛好的點讀日常。</h2></div><a href={FORM_URL} target="_blank" rel="noreferrer" className={styles.primaryButton}>前往團購表單 <ExternalLink /></a></div></section>
      </main>
    </div>
  );
}
