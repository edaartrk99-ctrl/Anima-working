import { CORE_EMOTIONS } from "../lib/emotions";

const SIZE = 300;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R_OUTER = 148;
const R_INNER = 72;
const GAP = 1.6; // derece cinsinden dilimler arası boşluk

function polar(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(startAngle, endAngle) {
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  const oStart = polar(CX, CY, R_OUTER, startAngle);
  const oEnd = polar(CX, CY, R_OUTER, endAngle);
  const iEnd = polar(CX, CY, R_INNER, endAngle);
  const iStart = polar(CX, CY, R_INNER, startAngle);
  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${R_OUTER} ${R_OUTER} 0 ${largeArc} 1 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${R_INNER} ${R_INNER} 0 ${largeArc} 0 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

export default function EmotionWheel({ selectedCoreId, onSelect }) {
  const step = 360 / CORE_EMOTIONS.length;

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      width="100%"
      height="100%"
      style={{ maxWidth: 340, margin: "0 auto", display: "block", overflow: "visible" }}
    >
      {CORE_EMOTIONS.map((core, i) => {
        const start = i * step + GAP / 2;
        const end = (i + 1) * step - GAP / 2;
        const mid = (start + end) / 2;
        const isSelected = selectedCoreId === core.id;
        const dir = polar(0, 0, isSelected ? 8 : 0, mid);
        return (
          <path
            key={core.id}
            d={slicePath(start, end)}
            fill={core.color}
            opacity={selectedCoreId && !isSelected ? 0.45 : 1}
            style={{
              cursor: "pointer",
              transform: `translate(${dir.x}px, ${dir.y}px)`,
              transition: "transform 0.25s ease, opacity 0.25s ease",
            }}
            onClick={() => onSelect(core.id)}
          >
            <title>{core.label}</title>
          </path>
        );
      })}
      {/* dilim etiketleri */}
      {CORE_EMOTIONS.map((core, i) => {
        const start = i * step;
        const end = (i + 1) * step;
        const mid = (start + end) / 2;
        const pos = polar(CX, CY, (R_OUTER + R_INNER) / 2, mid);
        return (
          <text
            key={core.id}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="11.5"
            fontWeight="600"
            fill="#2B2620"
            style={{ pointerEvents: "none", fontFamily: "'DM Sans', sans-serif" }}
          >
            {core.label}
          </text>
        );
      })}
      <circle cx={CX} cy={CY} r={R_INNER - 4} fill="#FFFFFF" />
    </svg>
  );
}
