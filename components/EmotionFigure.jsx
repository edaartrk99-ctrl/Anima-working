// Duyguların nasıl oluştuğunu anlatmak için basit, oyuncaklı animasyonlu figür.
// Her "stage" bir aşamayı temsil eder: tetikleyici → beden → beyin → duygu → eylem.

const FACE = "#2B2620";

function Head({ fill = "#F4EEE2", children }) {
  return (
    <g>
      <circle cx="70" cy="76" r="46" fill={fill} stroke={FACE} strokeWidth="2.5" />
      {children}
    </g>
  );
}

export default function EmotionFigure({ stage, color = "#E85D5D" }) {
  return (
    <svg viewBox="0 0 140 150" width="128" height="138" style={{ display: "block", margin: "0 auto", filter: "drop-shadow(0 4px 12px rgba(43, 38, 32, 0.08))" }}>
      {stage === "trigger" && (
        <>
          <g style={{ transformOrigin: "108px 34px", animation: "pop 1.4s ease-in-out infinite" }}>
            <path
              d="M108 14 L114 28 L129 30 L118 40 L121 55 L108 47 L95 55 L98 40 L87 30 L102 28 Z"
              fill="#F2994A"
              stroke={FACE}
              strokeWidth="2"
            />
          </g>
          <Head>
            <circle cx="55" cy="72" r="4" fill={FACE} />
            <circle cx="85" cy="72" r="4" fill={FACE} />
            <path d="M58 92 Q70 96 82 92" stroke={FACE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </Head>
        </>
      )}

      {stage === "body" && (
        <>
          <g style={{ transformOrigin: "70px 20px", animation: "bounceSoft 1s ease-in-out infinite" }}>
            <path
              d="M70 10 C 62 20, 56 28, 70 36 C 84 28, 78 20, 70 10 Z"
              fill="#E85D5D"
            />
          </g>
          <Head>
            <circle cx="55" cy="72" r="5" fill={FACE} />
            <circle cx="85" cy="72" r="5" fill={FACE} />
            <ellipse cx="70" cy="94" rx="8" ry="6" fill={FACE} />
          </Head>
          <g style={{ animation: "wiggle 0.5s ease-in-out infinite" }}>
            <path d="M22 60 L14 50 M20 66 L10 62" stroke="#58C4DC" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M118 60 L126 50 M120 66 L130 62" stroke="#58C4DC" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </>
      )}

      {stage === "brain" && (
        <>
          <g style={{ animation: "growIn 0.5s ease both" }}>
            <ellipse cx="100" cy="28" rx="20" ry="15" fill="#fff" stroke={FACE} strokeWidth="2" />
            <circle cx="76" cy="42" r="4" fill="#fff" stroke={FACE} strokeWidth="2" />
            <circle cx="68" cy="50" r="2.5" fill="#fff" stroke={FACE} strokeWidth="2" />
            <text x="100" y="33" textAnchor="middle" fontSize="16" fontWeight="700" fill={FACE}>
              ?
            </text>
          </g>
          <Head>
            <circle cx="55" cy="72" r="4" fill={FACE} />
            <circle cx="85" cy="72" r="4" fill={FACE} />
            <path d="M60 94 Q70 90 80 94" stroke={FACE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </Head>
        </>
      )}

      {stage === "emotion" && (
        <>
          <circle
            cx="70"
            cy="76"
            r="58"
            fill={color}
            opacity="0.25"
            style={{ animation: "pulse 2s ease-in-out infinite", transformOrigin: "70px 76px" }}
          />
          <Head fill={color}>
            <circle cx="55" cy="72" r="4.5" fill={FACE} />
            <circle cx="85" cy="72" r="4.5" fill={FACE} />
            <path d="M56 90 Q70 102 84 90" stroke={FACE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </Head>
        </>
      )}

      {stage === "action" && (
        <>
          <Head fill={color}>
            <circle cx="55" cy="72" r="4.5" fill={FACE} />
            <circle cx="85" cy="72" r="4.5" fill={FACE} />
            <path d="M58 92 Q70 98 82 92" stroke={FACE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </Head>
          <g style={{ animation: "bounceSoft 0.8s ease-in-out infinite" }}>
            <path
              d="M108 76 L128 76 M120 68 L130 76 L120 84"
              stroke={FACE}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </>
      )}
    </svg>
  );
}
