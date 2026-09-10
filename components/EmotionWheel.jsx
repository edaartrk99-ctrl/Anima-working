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
      <defs>
        <filter id="wheelShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dx="0" dy="2" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.08" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {CORE_EMOTIONS.map((core, i) => {
        const start = i * step + GAP / 2;
        const end = (i + 1) * step - GAP / 2;
        const mid = (start + end) / 2;
        const isSelected = selectedCoreId === core.id;
        const dir = polar(0, 0, isSelected ? 10 : 0, mid);
        return (
          <g key={core.id}>
            <path
              d={slicePath(start, end)}
              fill={core.color}
              opacity={selectedCoreId && !isSelected ? 0.4 : 1}
              style={{
                cursor: "pointer",
                transform: `translate(${dir.x}px, ${dir.y}px)`,
                transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease",
                filter: "url(#wheelShadow)",
              }}
              onClick={() => onSelect(core.id)}
            >
              <title>{core.label}</title>
            </path>
          </g>
        );
      })}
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
            style={{ pointerEvents: "none", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.2px" }}
          >
            {core.label}
          </text>
        );
      })}
      <circle cx={CX} cy={CY} r={R_INNER - 4} fill="#FFFFFF" style={{ boxShadow: "0 4px 16px rgba(43, 38, 32, 0.1)" }} />
    </svg>
  );
}
