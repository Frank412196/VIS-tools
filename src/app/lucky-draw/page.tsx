import type { Metadata } from "next";
import LuckyDraw from "./lucky-draw";

export const metadata: Metadata = {
  title: "抽獎轉盤",
  description: "輸入名單，轉動轉盤抽出得獎者",
};

export default function LuckyDrawPage() {
  return (
    <main
      className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6"
    >
      <h1 className="text-3xl font-bold">抽獎轉盤</h1>
      <LuckyDraw />
    </main>
  );
}
