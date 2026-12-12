import { pickRandom, randomIndex } from "@/lib/random";

type Tier = "good" | "fair" | "bad";

type Fortune = {
  name: string;
  tier: Tier;
  /** 抽中的機率（百分比），全部加起來是 100 */
  weight: number;
  messages: readonly string[];
};

export const FORTUNES: readonly Fortune[] = [
  {
    name: "大吉",
    tier: "good",
    weight: 15,
    messages: [
      "萬事順心，想做的事今天就動手吧！",
      "好運正旺，大膽一點會有意外的收穫。",
    ],
  },
  {
    name: "中吉",
    tier: "good",
    weight: 20,
    messages: [
      "運勢穩穩向上，努力會被看見。",
      "身邊有貴人，遇到問題不妨開口請教。",
    ],
  },
  {
    name: "小吉",
    tier: "good",
    weight: 20,
    messages: [
      "小小的好事正在路上，留意身邊的驚喜。",
      "把小事做好，好運就會慢慢累積。",
    ],
  },
  {
    name: "吉",
    tier: "fair",
    weight: 18,
    messages: [
      "平順的一天，照自己的步調走就好。",
      "心平氣和，事情自然會往好的方向發展。",
    ],
  },
  {
    name: "末吉",
    tier: "fair",
    weight: 12,
    messages: [
      "好運來得晚一點，耐心等待就會等到。",
      "開頭或許不太順，但會漸入佳境。",
    ],
  },
  {
    name: "凶",
    tier: "bad",
    weight: 10,
    messages: [
      "今天適合低調行事，重要決定先緩一緩。",
      "容易有小波折，多檢查一次就能避開。",
    ],
  },
  {
    name: "大凶",
    tier: "bad",
    weight: 5,
    messages: [
      "最低點已經到了，接下來只會越來越好！",
      "凡事放慢腳步，平安度過就是勝利。",
    ],
  },
];

const ASPECTS: readonly { label: string; texts: Record<Tier, readonly string[]> }[] = [
  {
    label: "工作",
    texts: {
      good: ["靈感不斷，適合推進重要的事", "提案容易獲得認同", "效率很高，卡關的事有望突破"],
      fair: ["按部就班就能完成目標", "先處理最重要的一件事", "適合整理與規劃"],
      bad: ["送出前再檢查一次", "避免同時處理太多事", "溝通時把話說清楚，以免誤會"],
    },
  },
  {
    label: "感情",
    texts: {
      good: ["真誠表達，會得到溫暖的回應", "適合約喜歡的人見面", "與身邊的人默契十足"],
      fair: ["多聽少說，關係更融洽", "一句問候就能拉近距離", "順其自然，不必著急"],
      bad: ["情緒來時先深呼吸", "給彼此一點空間", "別把無心的話放在心上"],
    },
  },
  {
    label: "財運",
    texts: {
      good: ["可能有意外的小收穫", "適合檢視自己的理財計畫", "容易買到划算的好東西"],
      fair: ["收支平穩，維持現狀就好", "買東西前先想一想", "適合記帳"],
      bad: ["避免衝動購物", "留意隨身財物", "金錢往來要看清楚"],
    },
  },
  {
    label: "健康",
    texts: {
      good: ["精神飽滿，適合出門運動", "活力充沛，心情也跟著好", "睡得好，狀態絕佳"],
      fair: ["記得多喝水", "久坐之後起來伸展一下", "三餐定時最重要"],
      bad: ["別熬夜，早點休息", "放慢步調，留意腳下", "累了就休息，不要硬撐"],
    },
  },
];

const COLORS = [
  { name: "紅色", value: "#dc2626" },
  { name: "橘色", value: "#ea580c" },
  { name: "黃色", value: "#facc15" },
  { name: "綠色", value: "#16a34a" },
  { name: "藍色", value: "#2563eb" },
  { name: "紫色", value: "#9333ea" },
  { name: "粉紅色", value: "#f472b6" },
  { name: "白色", value: "#ffffff" },
] as const;

function pickFortune() {
  const totalWeight = FORTUNES.reduce((sum, { weight }) => sum + weight, 0);
  let ticket = randomIndex(totalWeight);
  for (const fortune of FORTUNES) {
    if (ticket < fortune.weight) return fortune;
    ticket -= fortune.weight;
  }
  return FORTUNES[0];
}

export function drawFortune() {
  const { name, tier, messages } = pickFortune();
  return {
    name,
    tier,
    message: pickRandom(messages),
    aspects: ASPECTS.map(({ label, texts }) => ({
      label,
      text: pickRandom(texts[tier]),
    })),
    luckyColor: pickRandom(COLORS),
    luckyNumber: randomIndex(99) + 1,
    date: new Date().toLocaleDateString("zh-TW", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long",
    }),
  };
}

export type DrawnFortune = ReturnType<typeof drawFortune>;
