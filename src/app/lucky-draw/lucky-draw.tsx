"use client";

import { useState } from "react";
import { randomIndex } from "@/lib/random";
import Wheel from "./wheel";

const SPIN_MS = 5000;
const FULL_TURNS = 6;

function parseNames(text: string) {
  return text
    .split(/[\n,，、]/)
    .map((name) => name.trim())
    .filter(Boolean);
}

type Winner = { index: number; name: string };

export default function LuckyDraw() {
  const [text, setText] = useState("");
  const [rotation, setRotation] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<Winner | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const names = parseNames(text);
  const canSpin = names.length >= 2 && !spinning;

  function changeText(value: string) {
    setText(value);
    setWinner(null);
  }

  function spin() {
    if (!canSpin) return;

    // 先公平抽出得獎者，再計算讓指針停在該格的角度
    const index = randomIndex(names.length);
    const name = names[index];
    const angle = 360 / names.length;
    // 停在格內 15%～85% 的位置，避免壓到分隔線
    const target = (index + 0.15 + Math.random() * 0.7) * angle;
    const offset = (((-target - rotation) % 360) + 360) % 360;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reducedMotion ? 0 : SPIN_MS;

    setWinner(null);
    setSpinning(true);
    setDurationMs(duration);
    setRotation(rotation + FULL_TURNS * 360 + offset);

    // 切到其他頁時這裡只會被隱藏，所以不取消計時，回來就能看到結果
    setTimeout(() => {
      setSpinning(false);
      setWinner({ index, name });
      setHistory((previous) => [...previous, name]);
    }, duration + 100);
  }

  function removeWinner() {
    if (!winner) return;
    changeText(names.filter((_, index) => index !== winner.index).join("\n"));
  }

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_18rem]">
      <section className="flex flex-col gap-6" aria-label="轉盤">
        <Wheel names={names} rotation={rotation} durationMs={durationMs} />

        <button
          type="button"
          onClick={spin}
          disabled={!canSpin}
          className="mx-auto h-12 w-48 cursor-pointer rounded-full bg-foreground text-lg font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {spinning ? "抽獎中…" : "開始抽獎"}
        </button>

        <div aria-live="polite" className="min-h-28 text-center">
          {winner ? (
            <>
              <p className="text-zinc-600 dark:text-zinc-400">恭喜中獎</p>
              <p data-testid="winner" className="text-4xl font-bold break-words">
                {winner.name}
              </p>
              <button
                type="button"
                onClick={removeWinner}
                className="mt-3 cursor-pointer underline underline-offset-4"
              >
                從名單移除，避免重複中獎
              </button>
            </>
          ) : (
            names.length < 2 && (
              <p className="text-zinc-600 dark:text-zinc-400">
                請輸入至少 2 個名字
              </p>
            )
          )}
        </div>
      </section>

      <section className="flex flex-col gap-6" aria-label="名單與紀錄">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="names" className="font-semibold">
              抽獎名單
            </label>
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              共 {names.length} 人
            </span>
          </div>
          <textarea
            id="names"
            value={text}
            onChange={(event) => changeText(event.target.value)}
            disabled={spinning}
            rows={12}
            placeholder={"每行一個名字，例如：\n小明\n小華\n小美"}
            className="resize-y rounded-lg border border-zinc-400 bg-transparent p-3 leading-7 disabled:opacity-60 dark:border-zinc-600"
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            也可以用逗號或頓號分隔
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <h2 className="font-semibold">中獎紀錄</h2>
              <button
                type="button"
                onClick={() => setHistory([])}
                className="cursor-pointer text-sm underline underline-offset-4"
              >
                清除紀錄
              </button>
            </div>
            <ol className="list-decimal space-y-1 pl-6 break-words">
              {history.map((name, index) => (
                <li key={index}>{name}</li>
              ))}
            </ol>
          </div>
        )}
      </section>
    </div>
  );
}
