import type { Metadata } from "next";
import Pomodoro from "./pomodoro";

export const metadata: Metadata = {
  title: "番茄鐘",
  description: "以專注與休息交替的節奏，幫助你專心工作",
};

export default function PomodoroPage() {
  return (
    <main
      className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6"
    >
      <h1 className="text-3xl font-bold">番茄鐘</h1>
      <Pomodoro />
    </main>
  );
}
