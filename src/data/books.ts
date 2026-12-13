export type BookPage = {
  slug: string;
  spine: string;
  title: string;
  subtitle: string;
  kind: "character" | "world";
  spineColor: string;
  spineText: string;
  height: number;
  summary: string;
  details: { label: string; value: string }[];
  notes: string[];
};

export const site = {
  name: "不思議書閣",
  nameEn: "Wonder Cabinet",
  tagline: "愛麗絲夢遊仙境主題的原創角色書庫。",
} as const;

export const books: BookPage[] = [
  {
    slug: "alice",
    spine: "Alice",
    title: "愛麗絲",
    subtitle: "墜入午後的旅人",
    kind: "character",
    spineColor: "#5b6f8a",
    spineText: "#f4efe4",
    height: 90,
    summary:
      "循著懷錶的回聲掉進茶會之下。她記得自己的名字，卻常常忘記這場夢該如何結束。",
    details: [
      { label: "年齡", value: "13" },
      { label: "所屬", value: "茶會邊界" },
      { label: "特徵", value: "藍裙邊總沾著花瓣與泥土" },
    ],
    notes: [
      "對「長大」這件事既好奇又抗拒。",
      "會把問句寫在撲克牌背面。",
      "唯獨相信會說話的貓。",
    ],
  },
  {
    slug: "hatter",
    spine: "Hatter",
    title: "瘋帽匠",
    subtitle: "永晝茶會的主人",
    kind: "character",
    spineColor: "#6e3f2d",
    spineText: "#f2e4cf",
    height: 98,
    summary:
      "時間在他這裡停過一次，從此茶杯永遠溫熱。說話像拼貼詩，卻總能把人帶回正題旁邊。",
    details: [
      { label: "年齡", value: "不明" },
      { label: "所屬", value: "三月兔茶桌" },
      { label: "特徵", value: "高帽裡藏著未寄出的邀請卡" },
    ],
    notes: [
      "討厭被問現在幾點。",
      "帽帶顏色會隨心情微微改變。",
      "對愛麗絲特別有耐心。",
    ],
  },
  {
    slug: "queen",
    spine: "Queen",
    title: "紅心皇后",
    subtitle: "庭園與判決",
    kind: "character",
    spineColor: "#8b2f3b",
    spineText: "#f7ebe6",
    height: 94,
    summary:
      "命令像紅玫瑰一樣盛開。她要的不是答案，而是全場都跟著她的節奏呼吸。",
    details: [
      { label: "年齡", value: "不願透露" },
      { label: "所屬", value: "紅心宮廷" },
      { label: "特徵", value: "權杖頂端是一顆會跳動的紅心" },
    ],
    notes: [
      "真正害怕的是安靜。",
      "私下會修整被塗紅的白玫瑰。",
      "判決可以撤回——若有人敢把茶端對。",
    ],
  },
  {
    slug: "wonderland",
    spine: "World",
    title: "仙境手記",
    subtitle: "規則會自己改寫",
    kind: "world",
    spineColor: "#2f4a3c",
    spineText: "#e7f0e8",
    height: 86,
    summary:
      "這裡的路會彎曲成菱格，門只對問對問題的人打開。愛麗絲主題的原創舞台：茶會、庭園、與尚未寫完的審判。",
    details: [
      { label: "時代", value: "維多利亞奇幻" },
      { label: "核心", value: "夢境邏輯" },
      { label: "象徵", value: "菱格、懷錶、紅心" },
    ],
    notes: [
      "茶會永遠在「差一點就準時」的狀態。",
      "地圖以撲克牌花色分區。",
      "角色頁會隨故事持續補寫。",
    ],
  },
];

export function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}
