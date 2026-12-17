"use client";

import { useEffect, useMemo, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { KIDSREAD_GROUPBUY_URL } from "@/data/groupbuy";
import {
  KIDSREAD_BUNDLES,
  KIDSREAD_CATALOG,
  KIDSREAD_CATEGORY_FILTERS,
  KIDSREAD_RECOMMENDATIONS,
  type KidsReadBundle,
  type KidsReadCategoryKey,
  type KidsReadProduct,
} from "@/data/kidsread";
import { getKidsReadGroupbuyUrl } from "@/lib/groupbuy";
import "./cjhouse-reading-guide.module.css";

type AgeFilterKey = "all" | "0–2" | "2–4" | "5+";

const PAGE_SIZE = 8;

const ageFilters: { key: AgeFilterKey; label: string }[] = [
  { key: "all", label: "全部年齡" },
  { key: "0–2", label: "0–2 歲" },
  { key: "2–4", label: "2–4 歲" },
  { key: "5+", label: "5 歲以上" },
];

const videos = [
  { title: "NATURE & ME", subtitle: "三語自然聲音書示範", image: KIDSREAD_RECOMMENDATIONS[0].image },
  { title: "Jane Foster's", subtitle: "互動硬頁書示範", image: KIDSREAD_RECOMMENDATIONS[1].image },
  { title: "Look, Find & Slide!", subtitle: "躲貓貓滑塊示範", image: KIDSREAD_RECOMMENDATIONS[2].image },
  { title: "Busy Day", subtitle: "找找翻翻書示範", image: KIDSREAD_RECOMMENDATIONS[3].image },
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

  const values = state ? state.values.map((value, index) => (index === 0 ? String(value) : String(value).padStart(2, "0"))) : ["--", "--", "--", "--"];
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

function parseAgeRange(ageText: string): [number, number] | null {
  const normalized = ageText.replace(/歲半/g, ".5").replace(/\s+/g, "");
  const rangeMatch = normalized.match(/(\d+(?:\.\d+)?)[–\-~到至](\d+(?:\.\d+)?)/);
  if (rangeMatch) {
    return [Number(rangeMatch[1]), Number(rangeMatch[2])];
  }
  const plusMatch = normalized.match(/(\d+(?:\.\d+)?)(?:歲以上|\+|起)/);
  if (plusMatch) {
    return [Number(plusMatch[1]), Infinity];
  }
  const singleMatch = normalized.match(/(\d+(?:\.\d+)?)/);
  if (singleMatch) {
    const num = Number(singleMatch[1]);
    return [num, num];
  }
  return null;
}

function matchesAgeFilter(productAge: string, selectedAge: AgeFilterKey): boolean {
  if (selectedAge === "all") return true;
  const range = parseAgeRange(productAge);
  if (!range) return false;
  const [min, max] = range;
  if (selectedAge === "0–2") return min <= 2 && max >= 0;
  if (selectedAge === "2–4") return min <= 4 && max >= 2;
  if (selectedAge === "5+") return max >= 5;
  return true;
}

function ProductCard({ product }: { product: KidsReadProduct }) {
  return (
    <a
      className="product-card external-link"
      href={getKidsReadGroupbuyUrl(product.itemId)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={product.title + " 前往團購頁對應商品"}
    >
      <div className="product-art">
        {product.lowStock && <span className="low-stock-badge">數量極低・即將完售</span>}
        <RemoteImage src={product.image} alt={product.title} />
      </div>
      <div className="product-body">
        <div className="product-tags">
          <span>{product.age}</span>
          {product.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <h3 title={product.title}>{product.title}</h3>
        {product.highlights ? (
          <>
            <ul className="product-highlights">
              {product.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="product-highlight-note">{product.highlightNote}</p>
          </>
        ) : (
          <p>{product.description}</p>
        )}
        <div className="product-bottom">
          <span className="product-cta" aria-hidden="true">
            <ShoppingCart />
            <span>前往團購頁看商品</span>
          </span>
        </div>
      </div>
    </a>
  );
}

function BundleCard({ bundle }: { bundle: KidsReadBundle }) {
  return (
    <a
      className="bundle-card external-link"
      href={getKidsReadGroupbuyUrl(bundle.itemId)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={bundle.title + " 前往團購頁對應套組"}
    >
      <RemoteImage src={bundle.image} alt={bundle.title} />
      <div className="bundle-card-body">
        <span className="bundle-age">{bundle.age}</span>
        <h3>{bundle.title}</h3>
        <ul className="bundle-list">
          {bundle.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="bundle-footer">
          <span className="bundle-action">前往團購頁看套組</span>
          <span className="bundle-cart" aria-hidden="true">
            <ShoppingCart />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function CjhouseReadingGuide() {
  const [category, setCategory] = useState<KidsReadCategoryKey>("all");
  const [age, setAge] = useState<AgeFilterKey>("all");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const catalogByAge = useMemo(() => {
    return KIDSREAD_CATALOG.filter((product) => matchesAgeFilter(product.age, age));
  }, [age]);

  const availableCategoryFilters = useMemo(() => {
    const counts = new Map<KidsReadCategoryKey, number>();
    catalogByAge.forEach((product) => {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    });
    return KIDSREAD_CATEGORY_FILTERS.filter((item) => item.key === "all" || (counts.get(item.key) ?? 0) > 0);
  }, [catalogByAge]);

  const activeCategory: KidsReadCategoryKey = availableCategoryFilters.some((item) => item.key === category)
    ? category
    : "all";

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return catalogByAge.filter((product) => {
      const matchCategory = activeCategory === "all" || product.category === activeCategory;
      const matchQuery =
        !normalized ||
        (product.title + " " + product.description + " " + product.tags.join(" ")).toLowerCase().includes(normalized);
      return matchCategory && matchQuery;
    });
  }, [activeCategory, catalogByAge, query]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProducts.length - visibleProducts.length);

  const handleAgeChange = (nextAge: AgeFilterKey) => {
    setAge(nextAge);
    setVisibleCount(PAGE_SIZE);
  };

  const handleCategoryChange = (nextCategory: KidsReadCategoryKey) => {
    setCategory(nextCategory);
    setVisibleCount(PAGE_SIZE);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setAge("all");
    setCategory("all");
    setQuery("");
    setVisibleCount(PAGE_SIZE);
  };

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
            <h2 className="bundle-section-title">分齡推薦套組</h2>
            <div className="bundle-grid">
              {KIDSREAD_BUNDLES.map((bundle) => (
                <BundleCard key={bundle.itemId} bundle={bundle} />
              ))}
            </div>
          </div>
        </section>

        <section className="rank-section" id="recommendations">
          <div className="wrap">
            <div className="cj-special-head"><h3>✨ CJ特別推薦!!</h3></div>
            <div className="cj-feature-layout">
              <div className="cj-recommend-column">
                <div className="cj-recommend-grid" aria-label="CJ推薦單本書籍">
                  {KIDSREAD_RECOMMENDATIONS.map((product, index) => (
                    <a
                      className="cj-recommend-card external-link"
                      href={getKidsReadGroupbuyUrl(product.itemId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={product.title + " 前往團購頁對應商品"}
                      key={product.itemId}
                    >
                      <div className="cj-recommend-visual">
                        <RemoteImage src={product.image} alt={product.title} />
                        <span className="cj-recommend-badge">★ CJ推薦 #{index + 1}</span>
                      </div>
                      <div className="cj-recommend-body">
                        <h4>{product.title}</h4>
                        <div className="cj-recommend-tags">
                          {product.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <p>{product.description}</p>
                        <div className="cj-recommend-footer">
                          <span className="cj-recommend-action">前往團購頁看商品</span>
                          <span className="buy-link" aria-hidden="true">
                            <ShoppingCart />
                          </span>
                        </div>
                      </div>
                    </a>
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
              <label className="search" aria-label="搜尋商品">
                <span>⌕</span>
                <input
                  value={query}
                  onChange={(event) => handleQueryChange(event.target.value)}
                  placeholder="搜尋商品名稱（中文或英文）…"
                />
              </label>
            </div>
            <div className="filter-panel" aria-label="商品篩選">
              <div className="filter-group">
                <h3><span>①</span>孩子幾歲？</h3>
                <div className="filters">
                  {ageFilters.map((item) => (
                    <button
                      type="button"
                      className={age === item.key ? "pill active" : "pill"}
                      onClick={() => handleAgeChange(item.key)}
                      key={item.key}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h3><span>②</span>分類</h3>
                <div className="filters">
                  {availableCategoryFilters.map((item) => (
                    <button
                      type="button"
                      key={item.key}
                      className={activeCategory === item.key ? "pill active" : "pill"}
                      onClick={() => handleCategoryChange(item.key)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <p className="result-count" aria-live="polite">
              {filteredProducts.length > visibleProducts.length
                ? `目前顯示 ${visibleProducts.length} / ${filteredProducts.length} 項品項`
                : `目前顯示 ${filteredProducts.length} 項品項`}
            </p>
            {visibleProducts.length > 0 ? (
              <>
                <div className="product-grid">
                  {visibleProducts.map((product) => (
                    <ProductCard product={product} key={product.itemId} />
                  ))}
                </div>
                {remainingCount > 0 && (
                  <div className="load-more-wrap">
                    <button
                      type="button"
                      className="load-more-btn"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    >
                      載入更多商品（再顯示 {Math.min(PAGE_SIZE, remainingCount)} 項・剩餘 {remainingCount} 項）
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state show">
                <p>找不到符合條件的品項，試試其他關鍵字或重新篩選。</p>
                <button type="button" className="pill active" onClick={handleResetFilters}>
                  重設篩選條件
                </button>
              </div>
            )}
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
                <a className="resource-link" href="https://docs.google.com/spreadsheets/d/1lN4j9oOIauiG-XOGSbBgkRVLflr5rTqA/edit?gid=358290917#gid=358290917" target="_blank" rel="noopener noreferrer">開啟音檔清單</a>
              </article>
            </div>
          </div>
        </section>

        <section className="bottom-cta">
          <div className="wrap bottom-cta-inner">
            <div><h2>KIDsREAD × CJHOUSE 專屬團購</h2><p>點選喜歡的商品可直接跳轉至團購表對應位置。</p></div>
            <a className="primary-cta external-link" href={KIDSREAD_GROUPBUY_URL} target="_blank" rel="noopener noreferrer">前往團購頁 →</a>
          </div>
        </section>
      </div>
      <footer><div className="wrap footer-inner"><div className="footer-note"><strong>KIDsREAD × CJHOUSE</strong><br />分類選書依本次團購表整理；最新品項與庫存以團購表為準。</div><div>© CJHOUSE 導購頁</div></div></footer>
      <a className="floating-cta external-link" href={KIDSREAD_GROUPBUY_URL} target="_blank" rel="noopener noreferrer">前往團購頁</a>
    </main>
  );
}
