export const SITE_NAME = "VIS 的小工具箱";

export const TOOLS = [
  {
    href: "/lucky-draw",
    name: "抽獎轉盤",
    summary: "輸入名單，轉動轉盤，指針停在誰就是誰。中獎的人可以移出名單，接著抽下一位。",
    goodFor: "尾牙抽獎、分配報告順序、決定今天誰請客",
    action: "去抽獎",
  },
  {
    href: "/pomodoro",
    name: "番茄鐘",
    summary: "專注 25 分鐘，休息 5 分鐘，時間到會響鈴提醒。每段時間的長度都可以自己調整。",
    goodFor: "寫報告、讀書、處理一直拖著的事",
    action: "開始專注",
  },
  {
    href: "/fortune",
    name: "好運抽籤",
    summary: "搖一搖籤筒，從大吉到大凶抽出一支籤，再看看今天的工作、感情、財運和健康。",
    goodFor: "早上出門前、猶豫不決的時候",
    action: "抽一支籤",
  },
] as const;

export type ToolHref = (typeof TOOLS)[number]["href"];
