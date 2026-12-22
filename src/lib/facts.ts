// Every fact on this site comes from the client's earlier preview (legacy branch: src/pages, src/components).
// Nothing invented: no numbers, returns, assets under management, reviews or client names beyond these.
// Founding years are left out on purpose: the old preview and the company logos disagree on some of them.
export type T = { en: string; zh: string };

export const FACTS = {
  name: { en: "HH Nexus Capital", zh: "衡寰資本" } as T,
  legal: { en: "HH Nexus Capital Ltd.", zh: "衡寰資本有限公司" } as T,
  kind: { en: "Family Office & Cultural Capital Platform", zh: "家族辦公室與文化資本平台" } as T,
  motto: { en: "Connecting Capital, Culture, and Long-Term Value.", zh: "連結資本、文化與長期價值。" } as T,
  hq: { en: "Vancouver, Canada", zh: "加拿大溫哥華" } as T,
  email: "info@hhnexuscapital.com",
  reply: { en: "Our team will respond within 48 hours.", zh: "我們的團隊將在 48 小時內回覆。" } as T,
};

export const OVERVIEW: T[] = [
  {
    en: "HH Nexus Capital operates as a family-backed capital platform focused on long-term value creation across culture, craftsmanship, lifestyle, and strategic partnerships.",
    zh: "衡寰資本作為家族支持的資本平台運營，專注於文化、工藝、生活方式和戰略合作夥伴關係的長期價值創造。",
  },
  {
    en: "The platform connects operating companies, creative industries, and global networks into a cohesive ecosystem.",
    zh: "平台將營運公司、創意產業和全球網絡連結成一個有凝聚力的生態系統。",
  },
];

export const PHILOSOPHY: T[] = [
  {
    en: "HH Nexus Capital believes that meaningful value is created through patience, cultural relevance, and strong brand stewardship.",
    zh: "衡寰資本相信，有意義的價值是通過耐心、文化相關性和強大的品牌管理來創造的。",
  },
  {
    en: "Rather than short-term financial engineering, the platform focuses on nurturing businesses, creative ecosystems, and community-driven initiatives that generate lasting impact.",
    zh: "平台不追求短期金融工程，而是專注於培育企業、創意生態系統和社區驅動的倡議，以產生持久的影響。",
  },
];

export const PILLARS: { title: T; desc: T }[] = [
  {
    title: { en: "Craftsmanship & Heritage", zh: "工藝與傳承" },
    desc: { en: "Preserving and elevating traditional craftsmanship through modern business practices and long-term stewardship.", zh: "通過現代商業實踐和長期管理，保護和提升傳統工藝。" },
  },
  {
    title: { en: "Creative Industries", zh: "創意產業" },
    desc: { en: "Supporting art education, cultural programs, and creative skill development that strengthen communities.", zh: "支持藝術教育、文化項目和創意技能發展，以強化社區。" },
  },
  {
    title: { en: "Lifestyle & Community", zh: "生活方式與社區" },
    desc: { en: "Building hospitality and lifestyle brands rooted in quality sourcing, craftsmanship, and community engagement.", zh: "建立以優質採購、工藝和社區參與為根基的餐飲和生活方式品牌。" },
  },
  {
    title: { en: "Brand & Digital Strategy", zh: "品牌與數位策略" },
    desc: { en: "Providing brand identity, digital design, and strategic communications that empower the entire ecosystem.", zh: "提供品牌識別、數位設計和策略傳播，以賦能整個生態系統。" },
  },
];

export type Company = { slug: string; name: T; sector: T; logo: string; url?: string; desc: T };
export const COMPANIES: Company[] = [
  {
    slug: "hsin-framing", logo: "/images/logo-hsin-framing.png",
    name: { en: "Hsin Framing & Moulding", zh: "欣欣畫框" },
    sector: { en: "Art Craftsmanship / Manufacturing", zh: "藝術工藝 / 製造" },
    desc: { en: "Premium custom framing and art presentation for artists, collectors, galleries and designers in Vancouver.", zh: "位於溫哥華，專精高端定制畫框和藝術展示，服務藝術家、收藏家、畫廊和設計師。" },
  },
  {
    slug: "cambridge-art", logo: "/images/logo-cambridge-art.png",
    name: { en: "Cambridge Art Center", zh: "劍橋藝術中心" },
    sector: { en: "Art Education / Creative Programs", zh: "藝術教育 / 創意課程" },
    desc: { en: "Educational programs in craftsmanship, metal arts and creative skills, through workshops, mentorship and community engagement.", zh: "以工藝、金屬藝術和創意技能為重點的教育課程，通過工作坊、導師計劃和社區活動支持藝術家和學生。" },
  },
  {
    slug: "hsin-events", logo: "/images/logo-hsin-events.png",
    name: { en: "Hsin PR & Events", zh: "欣欣公關活動" },
    sector: { en: "Public Relations / Events", zh: "公共關係 / 活動策劃" },
    desc: { en: "Brand activations, cultural events and corporate experiences, built through curated events and strategic communications.", zh: "專精品牌推廣、文化活動和企業體驗，通過策劃活動和策略傳播與受眾建立互動。" },
  },
  {
    slug: "la-petite-elli", logo: "/images/logo-la-petite-elli.png",
    name: { en: "La Petite Elli Coffee & Tea Boutique", zh: "La Petite Elli 咖啡茶精品店" },
    sector: { en: "Lifestyle / Hospitality", zh: "生活方式 / 餐飲" },
    desc: { en: "A curated café and lifestyle boutique: specialty coffee, premium teas and artisanal ingredients.", zh: "精選咖啡廳和生活方式精品店，提供特色咖啡、高級茶和手工食材。" },
  },
  {
    slug: "bluluma", logo: "/images/logo-bluluma.png", url: "https://www.bluluma.com",
    name: { en: "Bluluma Design", zh: "Bluluma Design" },
    sector: { en: "Brand Strategy / Digital Design", zh: "品牌策略 / 數位設計" },
    desc: { en: "A creative studio for brand identity, website design and digital storytelling.", zh: "專精於品牌識別、網站設計和數位故事敘述的創意工作室。" },
  },
];

export const DIRECTION = {
  intro: {
    en: "HH Nexus Capital intends to expand its platform toward venture investment opportunities in emerging industries including artificial intelligence, consumer innovation, and cultural technology.",
    zh: "衡寰資本計劃將其平台擴展至新興產業的風險投資機會，包括人工智能、消費創新和文化科技。",
  } as T,
  areas: [
    { title: { en: "AI & Technology", zh: "AI 與科技" }, desc: { en: "Exploring opportunities in artificial intelligence, automation, and next-generation platforms.", zh: "探索人工智能、自動化和下一代平台的機會。" } },
    { title: { en: "Consumer Innovation", zh: "消費創新" }, desc: { en: "Identifying community-driven brands and digital consumer ecosystems with lasting potential.", zh: "發掘具有持久潛力的社區驅動品牌和數位消費生態系統。" } },
    { title: { en: "Cultural Technology", zh: "文化科技" }, desc: { en: "Investing in platforms that bridge cultural industries with modern technology and global distribution.", zh: "投資於連結文化產業與現代技術和全球分銷的平台。" } },
  ] as { title: T; desc: T }[],
};

export const VALUES: T[] = [
  { en: "Integrity", zh: "誠信正直" },
  { en: "Long-Term Thinking", zh: "長期思維" },
  { en: "Cultural Respect", zh: "文化尊重" },
  { en: "Community Focus", zh: "社區導向" },
  { en: "Execution Excellence", zh: "卓越執行" },
];

export const FOUNDER = {
  name: "Emily Lin",
  role: { en: "Founder & Managing Director", zh: "創辦人兼執行董事" } as T,
  bio: {
    en: "Emily Lin is an entrepreneur, cultural strategist, and platform builder with experience across brand development, creative industries, and cross-border partnerships. She founded HH Nexus Capital to build a family-backed platform connecting craftsmanship, creative industries, and lifestyle brands.",
    zh: "Emily Lin 是一位企業家、文化策略師和平台建設者，在品牌發展、創意產業和跨境合作方面擁有豐富經驗。她創立衡寰資本，建立一個連結工藝、創意產業和生活方式品牌的家族支持平台。",
  } as T,
};

export const HUBS = [
  { city: { en: "Vancouver", zh: "溫哥華" }, tz: "America/Vancouver", lat: "49.28°N", lon: "123.12°W" },
  { city: { en: "Singapore", zh: "新加坡" }, tz: "Asia/Singapore", lat: "1.35°N", lon: "103.82°E" },
  { city: { en: "Tokyo", zh: "東京" }, tz: "Asia/Tokyo", lat: "35.68°N", lon: "139.69°E" },
  { city: { en: "San Francisco", zh: "舊金山" }, tz: "America/Los_Angeles", lat: "37.77°N", lon: "122.42°W" },
];

export const INQUIRY_TYPES: T[] = [
  { en: "Investment inquiries", zh: "投資諮詢" },
  { en: "Partnership opportunities", zh: "合作機會" },
  { en: "Pitch deck submissions", zh: "商業計劃書提交" },
];

// Menu = the old preview's pages. Not built yet: links look real but don't navigate.
export const MENU: { href: string; label: T }[] = [
  { href: "/about", label: { en: "About", zh: "關於我們" } },
  { href: "/investment", label: { en: "Investment", zh: "資本理念" } },
  { href: "/portfolio", label: { en: "Portfolio", zh: "投資組合" } },
  { href: "/leadership", label: { en: "Leadership", zh: "領導團隊" } },
  { href: "/insights", label: { en: "Insights", zh: "洞察觀點" } },
  { href: "/contact", label: { en: "Contact", zh: "聯絡我們" } },
];
