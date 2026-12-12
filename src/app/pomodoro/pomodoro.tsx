"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

const MODES = {
  focus: { label: "專注", color: "#dc2626" },
  shortBreak: { label: "短休息", color: "#0d9488" },
  longBreak: { label: "長休息", color: "#2563eb" },
} as const;

type Mode = keyof typeof MODES;

const MODE_KEYS = Object.keys(MODES) as Mode[];
const DEFAULT_MINUTES: Record<Mode, number> = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
};
const MAX_MINUTES = 180;
const FOCUS_PER_LONG_BREAK = 4;
const RING_RADIUS = 140;

const toMs = (minutes: number) => minutes * 60_000;

function formatTime(ms: number) {
  const seconds = Math.ceil(ms / 1000);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
}

type Chime = { audio: AudioContext; at: number };

/**
 * 用音效時鐘預約提示音。切到其他工具時這個頁面的 effect 會停止，
 * 事先預約才能確保時間到一定會響。
 */
function scheduleChime(delayMs: number): Chime {
  const audio = new AudioContext();
  const at = delayMs / 1000;
  [660, 880, 1100].forEach((frequency, index) => {
    const start = at + index * 0.35;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.3, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.6);
  });
  return { audio, at };
}

export default function Pomodoro() {
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES);
  const [mode, setMode] = useState<Mode>("focus");
  const [remaining, setRemaining] = useState(toMs(DEFAULT_MINUTES.focus));
  // 倒數結束的時刻；null 代表沒有在計時
  const [deadline, setDeadline] = useState<number | null>(null);
  const [completed, setCompleted] = useState(0);
  const [message, setMessage] = useState("");
  const chime = useRef<Chime | null>(null);

  const running = deadline !== null;
  const total = toMs(minutes[mode]);
  const time = formatTime(remaining);
  const { label, color } = MODES[mode];

  const onTick = useEffectEvent(() => {
    if (deadline === null) return;
    const left = deadline - Date.now();
    if (left > 0) {
      setRemaining(left);
      return;
    }

    // 電腦睡眠時音效時鐘會暫停，醒來後若還沒響就立刻補響
    if (chime.current && chime.current.audio.currentTime < chime.current.at - 1) {
      cancelChime();
      chime.current = scheduleChime(0);
    }
    if (mode === "focus") {
      const count = completed + 1;
      setCompleted(count);
      switchMode(count % FOCUS_PER_LONG_BREAK === 0 ? "longBreak" : "shortBreak");
      setMessage("專注完成，休息一下吧！");
    } else {
      switchMode("focus");
      setMessage("休息結束，準備開始專注！");
    }
  });

  useEffect(() => {
    if (!running) return;
    const worker = new Worker(new URL("./ticker.worker.ts", import.meta.url));
    worker.onmessage = () => onTick();
    return () => worker.terminate();
  }, [running]);

  // 在分頁標題顯示倒數，切到其他分頁也看得到
  useEffect(() => {
    document.title = `${time} ${label}｜番茄鐘`;
  }, [time, label]);

  function cancelChime() {
    void chime.current?.audio.close();
    chime.current = null;
  }

  function switchMode(next: Mode) {
    setMode(next);
    setRemaining(toMs(minutes[next]));
    setDeadline(null);
    setMessage("");
  }

  function toggle() {
    if (deadline !== null) {
      setRemaining(Math.max(0, deadline - Date.now()));
      setDeadline(null);
      cancelChime();
      return;
    }
    cancelChime();
    chime.current = scheduleChime(remaining);
    setMessage("");
    setDeadline(Date.now() + remaining);
  }

  function changeMinutes(key: Mode, input: HTMLInputElement) {
    const value = Math.round(Number(input.value));
    const next =
      value >= 1 ? Math.min(value, MAX_MINUTES) : minutes[key];
    input.value = String(next);
    if (next === minutes[key]) return;
    setMinutes({ ...minutes, [key]: next });
    if (key === mode) setRemaining(toMs(next));
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        role="group"
        aria-label="計時模式"
        className="flex rounded-full bg-zinc-200 p-1 dark:bg-zinc-800"
      >
        {MODE_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={key === mode}
            onClick={() => switchMode(key)}
            disabled={running}
            className="cursor-pointer rounded-full px-5 py-2 font-medium disabled:cursor-not-allowed aria-pressed:bg-background aria-pressed:shadow-sm"
          >
            {MODES[key].label}
          </button>
        ))}
      </div>

      <div className="relative w-full max-w-80">
        <svg viewBox="-150 -150 300 300" aria-hidden className="block w-full">
          <circle
            r={RING_RADIUS}
            fill="none"
            strokeWidth={12}
            className="stroke-zinc-200 dark:stroke-zinc-800"
          />
          <circle
            r={RING_RADIUS}
            fill="none"
            stroke={color}
            strokeWidth={12}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - remaining / total}
            transform="rotate(-90)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
          <span
            role="timer"
            className="font-mono text-6xl font-bold tabular-nums"
          >
            {time}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={toggle}
          className="h-12 w-36 cursor-pointer rounded-full bg-foreground text-lg font-semibold text-background transition-opacity hover:opacity-85"
        >
          {running ? "暫停" : remaining < total ? "繼續" : "開始"}
        </button>
        <button
          type="button"
          onClick={() => {
            cancelChime();
            switchMode(mode);
          }}
          disabled={!running && remaining === total}
          className="h-12 w-28 cursor-pointer rounded-full border border-zinc-400 text-lg disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-600"
        >
          重設
        </button>
      </div>

      <div className="text-center">
        <p aria-live="polite" className="min-h-7 text-lg font-semibold">
          {message}
        </p>
        <p className="text-zinc-600 dark:text-zinc-400">
          已完成 {completed} 次專注
        </p>
      </div>

      <fieldset disabled={running} className="w-full disabled:opacity-50">
        <legend className="mb-3 font-semibold">時間設定（分鐘）</legend>
        <div className="grid grid-cols-3 gap-3">
          {MODE_KEYS.map((key) => (
            <label key={key} className="flex flex-col gap-1 text-sm">
              {MODES[key].label}
              <input
                type="number"
                min={1}
                max={MAX_MINUTES}
                defaultValue={minutes[key]}
                onBlur={(event) => changeMinutes(key, event.currentTarget)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") event.currentTarget.blur();
                }}
                className="w-full rounded-lg border border-zinc-400 bg-transparent px-3 py-2 text-base dark:border-zinc-600"
              />
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
