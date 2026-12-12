"use client";

import { useState } from "react";
import { drawFortune, type DrawnFortune } from "./fortunes";

const SHAKE_MS = 1800;

const TIER_COLORS: Record<DrawnFortune["tier"], string> = {
  good: "text-red-700 dark:text-red-400",
  fair: "text-amber-700 dark:text-amber-400",
  bad: "text-zinc-600 dark:text-zinc-400",
};

function FortuneTube({ shaking, drawn }: { shaking: boolean; drawn: boolean }) {
  return (
    <svg
      viewBox="0 0 160 230"
      aria-hidden
      className={`h-60 origin-bottom ${shaking ? "animate-shake motion-reduce:animate-none" : ""}`}
    >
      {[42, 60, 92, 110].map((x, index) => (
        <rect
          key={x}
          x={x}
          y={index % 2 ? 50 : 58}
          width={10}
          height={100}
          rx={3}
          fill="#e7c48f"
          stroke="#a16207"
        />
      ))}
      {/* 抽中的籤會從籤筒升起 */}
      <g
        className="transition-transform duration-500 motion-reduce:transition-none"
        style={{ transform: `translateY(${drawn ? -44 : 0}px)` }}
      >
        <rect x={75} y={48} width={11} height={110} rx={3} fill="#f5deb3" stroke="#a16207" />
        <rect x={75} y={48} width={11} height={18} rx={3} fill="#dc2626" />
      </g>
      <path d="M 28 90 H 132 L 124 222 H 36 Z" fill="#991b1b" />
      <rect x={24} y={84} width={112} height={14} rx={4} fill="#7f1d1d" />
      <rect x={60} y={116} width={40} height={82} rx={4} fill="#fef3c7" />
      <text
        x={80}
        textAnchor="middle"
        fontSize={26}
        fontWeight={700}
        fill="#7f1d1d"
      >
        <tspan x={80} y={149}>
          好
        </tspan>
        <tspan x={80} y={183}>
          運
        </tspan>
      </text>
    </svg>
  );
}

function FortuneResult({ fortune }: { fortune: DrawnFortune }) {
  return (
    <article className="flex flex-col gap-6 rounded-2xl border border-zinc-300 p-6 dark:border-zinc-700">
      <header className="flex flex-col items-center gap-3 text-center">
        <h2 className="text-zinc-600 dark:text-zinc-400">
          {fortune.date}的運勢
        </h2>
        <p
          data-testid="fortune"
          className={`text-7xl font-bold ${TIER_COLORS[fortune.tier]}`}
        >
          {fortune.name}
        </p>
        <p className="text-lg">{fortune.message}</p>
      </header>

      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 border-t border-zinc-300 pt-6 dark:border-zinc-700">
        {fortune.aspects.map(({ label, text }) => (
          <div key={label} className="contents">
            <dt className="font-semibold">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
        <dt className="font-semibold">幸運色</dt>
        <dd className="flex items-center gap-2">
          <span
            aria-hidden
            className="size-4 rounded-full border border-zinc-400"
            style={{ backgroundColor: fortune.luckyColor.value }}
          />
          {fortune.luckyColor.name}
        </dd>
        <dt className="font-semibold">幸運數字</dt>
        <dd>{fortune.luckyNumber}</dd>
      </dl>
    </article>
  );
}

export default function FortuneDraw() {
  const [shaking, setShaking] = useState(false);
  const [fortune, setFortune] = useState<DrawnFortune | null>(null);

  function draw() {
    setFortune(null);
    setShaking(true);
    // 切到其他頁時這裡只會被隱藏，所以不取消計時，回來就能看到結果
    setTimeout(() => {
      setShaking(false);
      setFortune(drawFortune());
    }, SHAKE_MS);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-center gap-6">
        <FortuneTube shaking={shaking} drawn={fortune !== null} />
        <button
          type="button"
          onClick={draw}
          disabled={shaking}
          className="h-12 w-48 cursor-pointer rounded-full bg-foreground text-lg font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {shaking ? "搖籤中…" : fortune ? "再抽一次" : "抽籤"}
        </button>
      </div>

      <div aria-live="polite">
        {fortune ? (
          <FortuneResult fortune={fortune} />
        ) : (
          <p className="text-center text-zinc-600 dark:text-zinc-400">
            {shaking ? "誠心默念你的願望…" : "按下抽籤，看看今天的運勢"}
          </p>
        )}
      </div>
    </div>
  );
}
