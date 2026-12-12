import type { ReactNode } from "react";
import type { ToolHref } from "@/lib/tools";

const INK = "#18181b";
const WHEEL_COLORS = ["#ffc72c", "#ef4444", "#ffffff", "#2dd4bf"];

function WheelArt() {
  return (
    <>
      <g className="origin-[100px_138px] transition-transform duration-1000 ease-out group-hover:rotate-[405deg] motion-reduce:transition-none">
        {Array.from({ length: 8 }, (_, index) => (
          <path
            key={index}
            d="M 100 138 L 100 58 A 80 80 0 0 1 156.569 81.431 Z"
            fill={WHEEL_COLORS[index % WHEEL_COLORS.length]}
            stroke={INK}
            strokeWidth={3}
            strokeLinejoin="round"
            transform={`rotate(${index * 45} 100 138)`}
          />
        ))}
      </g>
      <circle cx={100} cy={138} r={80} fill="none" stroke={INK} strokeWidth={7} />
      <circle cx={100} cy={138} r={13} fill="white" stroke={INK} strokeWidth={5} />
      <path d="M 86 48 H 114 L 100 78 Z" fill={INK} stroke="white" strokeWidth={2} />
    </>
  );
}

function TomatoArt() {
  return (
    <>
      <path
        d="M 100 70 C 150 52 184 92 180 142 C 177 190 140 218 100 218 C 60 218 23 190 20 142 C 16 92 50 52 100 70 Z"
        fill="#ef4444"
        stroke={INK}
        strokeWidth={6}
      />
      <path
        d="M 100 72 C 84 92 66 94 52 88 C 64 78 72 68 84 64 C 78 56 78 50 80 46 C 90 50 96 54 100 60 C 104 54 110 50 120 46 C 122 50 122 56 116 64 C 128 68 136 78 148 88 C 134 94 116 92 100 72 Z"
        fill="#16a34a"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <circle cx={100} cy={152} r={45} fill="white" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, index) => (
        <path
          key={index}
          d="M 100 113 V 119"
          stroke={INK}
          strokeWidth={index % 3 ? 2 : 4}
          transform={`rotate(${index * 30} 100 152)`}
        />
      ))}
      <path
        d="M 100 156 V 126"
        stroke={INK}
        strokeWidth={6}
        strokeLinecap="round"
        className="origin-[100px_152px] rotate-[150deg] transition-transform duration-1000 ease-out group-hover:rotate-[360deg] motion-reduce:transition-none"
      />
      <circle cx={100} cy={152} r={5} fill={INK} />
    </>
  );
}

function FortuneArt() {
  return (
    <>
      {[58, 76, 112, 130].map((x, index) => (
        <rect
          key={x}
          x={x}
          y={index % 2 ? 68 : 78}
          width={13}
          height={80}
          rx={3}
          fill="#fde9c4"
          stroke={INK}
          strokeWidth={3}
        />
      ))}
      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-5 motion-reduce:transition-none">
        <rect x={94} y={58} width={14} height={90} rx={3} fill="#fde9c4" stroke={INK} strokeWidth={3} />
        <rect x={94} y={58} width={14} height={18} rx={3} fill="#ef4444" stroke={INK} strokeWidth={3} />
      </g>
      <path d="M 44 108 H 158 L 148 220 H 54 Z" fill="#ffc72c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 36 102 H 166 V 120 H 36 Z" fill="#ef4444" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={101} cy={170} r={29} fill="white" stroke={INK} strokeWidth={5} />
      <text
        x={101}
        y={171}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={34}
        fill="#b91c1c"
        className="font-display font-black"
      >
        吉
      </text>
    </>
  );
}

const ART: Record<ToolHref, ReactNode> = {
  "/lucky-draw": <WheelArt />,
  "/pomodoro": <TomatoArt />,
  "/fortune": <FortuneArt />,
};

/** 用繩子掛在洞洞板掛勾上的工具插圖 */
export default function ToolIllustration({ href }: { href: ToolHref }) {
  return (
    <svg viewBox="0 0 200 226" aria-hidden className="block w-full overflow-visible">
      <path d="M 70 72 L 100 8 L 130 72" fill="none" stroke="white" strokeWidth={4} />
      {ART[href]}
      <circle cx={100} cy={8} r={8} fill="#d4d4d8" stroke={INK} strokeWidth={4} />
    </svg>
  );
}
