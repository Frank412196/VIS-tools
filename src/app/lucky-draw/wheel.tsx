const RADIUS = 200;
const COLORS = [
  "#c2410c",
  "#0f766e",
  "#a16207",
  "#1d4ed8",
  "#be123c",
  "#4d7c0f",
];
const MAX_LABEL_LENGTH = 7;

/** 以正上方為 0 度、順時針計算圓周上的座標 */
function pointAt(degrees: number) {
  const radians = ((degrees - 90) * Math.PI) / 180;
  return `${(RADIUS * Math.cos(radians)).toFixed(3)} ${(RADIUS * Math.sin(radians)).toFixed(3)}`;
}

function sliceColor(index: number, count: number) {
  // 最後一格與第一格相鄰，避免兩格同色
  const clashesWithFirst = index === count - 1 && index % COLORS.length === 0;
  return COLORS[clashesWithFirst && index > 0 ? 2 : index % COLORS.length];
}

function shorten(name: string) {
  const chars = Array.from(name);
  return chars.length > MAX_LABEL_LENGTH
    ? `${chars.slice(0, MAX_LABEL_LENGTH - 1).join("")}…`
    : name;
}

type WheelProps = {
  names: string[];
  rotation: number;
  durationMs: number;
};

export default function Wheel({ names, rotation, durationMs }: WheelProps) {
  const count = names.length;
  const angle = 360 / Math.max(count, 1);
  const fontSize = Math.min(20, (2 * Math.PI * RADIUS * 0.6) / Math.max(count, 1));

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* 指針固定在正上方 */}
      <div
        aria-hidden
        className="absolute -top-2 left-1/2 z-10 h-9 w-8 -translate-x-1/2 bg-foreground [clip-path:polygon(0_0,100%_0,50%_100%)]"
      />
      <svg
        viewBox="-206 -206 412 412"
        role="img"
        aria-label={`抽獎轉盤，共 ${count} 個名字`}
        className="block w-full"
      >
        <g
          data-testid="wheel"
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: "0px 0px",
            transition: `transform ${durationMs}ms cubic-bezier(0.12, 0.7, 0.1, 1)`,
          }}
        >
          {count < 2 && (
            <circle
              r={RADIUS}
              className={count === 0 ? "fill-zinc-200 dark:fill-zinc-800" : ""}
              fill={COLORS[0]}
            />
          )}
          {names.map((name, index) => {
            const start = index * angle;
            return (
              <g key={index}>
                {count > 1 && (
                  <path
                    d={`M 0 0 L ${pointAt(start)} A ${RADIUS} ${RADIUS} 0 0 1 ${pointAt(start + angle)} Z`}
                    fill={sliceColor(index, count)}
                    stroke="white"
                    strokeWidth={count > 60 ? 0.5 : 1.5}
                  />
                )}
                <text
                  transform={`rotate(${(start + angle / 2 - 90).toFixed(3)})`}
                  x={RADIUS - 28}
                  textAnchor="end"
                  dominantBaseline="central"
                  fontSize={fontSize.toFixed(2)}
                  fontWeight={600}
                  fill="white"
                >
                  {shorten(name)}
                </text>
              </g>
            );
          })}
        </g>
        <circle r={22} fill="white" stroke="#27272a" strokeWidth={4} />
        <circle r={RADIUS} fill="none" stroke="#27272a" strokeWidth={6} />
      </svg>
    </div>
  );
}
