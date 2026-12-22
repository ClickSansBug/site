import { useId } from "react";

// Line-drawn busts of Adrien ("a") and Ralph ("r"), ported from bustes4.js of the
// design. The head is a separate group (.b-tete) so that it can move.

const loops = (points: [number, number][], r: number, sweep: number) =>
  points
    .map((p, i) => (i === 0 ? `M${p[0].toFixed(1)},${p[1].toFixed(1)}` : `A${r},${r} 0 0 ${sweep} ${p[0].toFixed(1)},${p[1].toFixed(1)}`))
    .join(" ");

const adrienHair = () => {
  const cx = 121;
  const outer: [number, number][] = [];
  const R = [38, 43, 41, 46, 42, 46, 43, 44, 39];
  for (let i = 0; i < R.length; i++) {
    const t = ((196 - i * (212 / (R.length - 1))) * Math.PI) / 180;
    outer.push([cx + R[i]! * Math.cos(t), 126 - (R[i]! + 6) * Math.sin(t)]);
  }
  const fringe: [number, number][] = [
    [158, 138], [154, 122], [146, 114], [135, 120], [125, 111], [113, 124], [102, 119], [93, 130], [86, 144],
  ];
  return `${loops(outer, 13, 1)} ${loops([outer[outer.length - 1]!, ...fringe], 9, 1).replace(/^M[^A]+/, "")} Z`;
};

const BUSTS = {
  a: {
    cx: 121,
    rx: 33,
    ry: 39,
    step: 3.2,
    neck: "M110,165 L109,187 C91,191 26,201 18,300 L222,300 C214,201 151,191 133,187 L132,165 Z",
    clothes: "M103,186 C108,203 134,203 139,186 M108,187 C112,196 130,196 134,187 M62,236 C66,256 68,278 66,300 M180,236 C176,256 174,278 176,300",
    hair: adrienHair(),
    strands:
      "M98,84 c-5,-6 -3,-13 3,-15 M148,80 c5,-4 11,-2 12,3 M104,100 c4,-6 12,-6 14,0 M128,94 c3,-6 11,-6 13,1 M114,84 c3,-5 9,-5 11,0 M143,108 c3,-4 9,-3 10,2 M93,112 c2,-5 8,-6 10,-2",
    earphones: false,
  },
  r: {
    cx: 119,
    rx: 29,
    ry: 43,
    step: 3.2,
    neck: "M108,169 L107,191 C89,195 26,205 18,300 L222,300 C214,205 149,195 131,191 L130,169 Z",
    clothes: "M103,191 C108,206 130,206 135,191 M106,192 C111,201 127,201 132,192 M58,238 C66,248 72,258 76,270 M180,238 C172,248 166,258 162,270",
    hair: "M91,134 L88,118 L89,104 L95,93 L103,86 L106,79 L112,84 L117,76 L122,83 L129,77 L132,85 L140,82 L141,90 L147,96 L150,106 L150,120 L148,134 L145,124 L141,116 L137,122 L132,113 L127,121 L121,112 L116,120 L110,113 L105,121 L99,115 L95,125 Z",
    strands: "M108,100 L112,93 M124,97 L127,90 M137,101 L141,95",
    earphones: true,
  },
} as const;

export type BustId = keyof typeof BUSTS;

export function Bust({ who, className }: { who: BustId; className?: string }) {
  const b = BUSTS[who];
  const id = `b${who}${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 240 300" className={className ?? "buste"} aria-hidden="true">
      <defs>
        <pattern id={`${id}p`} width={b.step} height={b.step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={b.step} height={b.step} className="b-fond" stroke="none" />
          <path d={`M0,0 V${b.step}`} className="b-trait" strokeWidth="1.1" />
        </pattern>
        <clipPath id={`${id}h`}>
          <ellipse cx={b.cx} cy="130" rx={b.rx} ry={b.ry} />
        </clipPath>
      </defs>
      <g className="b-trait" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="b-fond" d={b.neck} />
        <path fill="none" d={b.clothes} />
        <g className={`b-tete b-tete-${who}`}>
          <g className="b-fond">
            <ellipse cx={b.cx} cy="130" rx={b.rx} ry={b.ry} />
            <path d={`M${b.cx - b.rx + 1},132 c-7,0 -8,15 0,15 M${b.cx + b.rx - 1},132 c7,0 8,15 0,15`} />
          </g>
          <path d={b.hair} fill={`url(#${id}p)`} />
          <path d={b.hair} fill="none" />
          <path d={b.strands} fill="none" />
          {b.earphones && (
            <>
              <circle cx="150" cy="141" r="3.4" className="b-fond" />
              <circle cx="88" cy="141" r="3.4" className="b-fond" />
              <path
                fill="none"
                strokeWidth="1.1"
                d="M150,145 C152,168 140,186 128,214 M88,145 C88,170 104,190 124,214 M126,214 L127,222 M124,222 L130,222 L129,230 L125,230 Z M127,230 C128,246 126,262 124,282"
              />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}
