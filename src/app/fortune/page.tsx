import type { Metadata } from "next";
import FortuneDraw from "./fortune-draw";

export const metadata: Metadata = {
  title: "好運抽籤",
  description: "抽一支籤，看看今天的運勢",
};

export default function FortunePage() {
  return (
    <main
      className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6"
    >
      <h1 className="text-3xl font-bold">好運抽籤</h1>
      <FortuneDraw />
    </main>
  );
}
