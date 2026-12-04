// The diagram shown beside the work list: a thin-line drawing of how a project works,
// built from the project's own `flow` steps in content.js, with its key number underneath.

const ON = "#EDEBE6";
const MUTED = "#8D8D92";
const LINE = "#27272B";
const ACCENT = "#FF4F1A";
const FONT = "Geist, system-ui, sans-serif";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function diagram(p) {
  const steps = p.flow;
  const x = 52, top = 118, bottom = 338;
  const gap = steps.length > 1 ? (bottom - top) / (steps.length - 1) : 0;
  const nodes = steps
    .map((label, i) => {
      const y = top + i * gap;
      const hot = i === 1;
      return `<circle cx="${x}" cy="${y}" r="5" fill="${hot ? ACCENT : "#0B0B0C"}" stroke="${hot ? ACCENT : ON}" stroke-width="1.2"/>
        <text x="${x + 22}" y="${y + 4.5}" font-size="14.5" fill="${hot ? ON : "#C4C2BC"}">${esc(label)}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet" font-family="${FONT}" aria-hidden="true">
    <text x="28" y="40" font-size="12.5" fill="${MUTED}">${esc(p.kind)}</text>
    <text x="372" y="40" font-size="12.5" fill="${MUTED}" text-anchor="end">${esc(p.status)}</text>
    <line x1="28" y1="58" x2="372" y2="58" stroke="${LINE}"/>
    <line x1="${x}" y1="${top}" x2="${x}" y2="${top + gap * (steps.length - 1)}" stroke="${ON}" stroke-opacity=".35"/>
    <circle r="3" fill="${ACCENT}"><animateMotion dur="${2.4 + steps.length * 0.4}s" repeatCount="indefinite" path="M${x} ${top} V${top + gap * (steps.length - 1)}"/></circle>
    ${nodes}
    <line x1="28" y1="392" x2="372" y2="392" stroke="${LINE}"/>
    <text x="28" y="446" font-size="46" fill="${ON}" letter-spacing="-2">${esc(p.metric.value)}</text>
    <text x="28" y="472" font-size="12.5" fill="${MUTED}">${esc(p.metric.label)}</text>
  </svg>`;
}

// The wide version, used as the "screen" at the top of each project card:
// the steps run left to right with a dot travelling along them.
export function diagramWide(p) {
  const steps = p.flow, n = steps.length;
  const W = 440, H = 210, y = 108, x0 = 34, x1 = W - 34, BG = "#0B0B0C";
  const gap = n > 1 ? (x1 - x0) / (n - 1) : 0;
  const dur = (2.4 + n * 0.6).toFixed(1);
  const nodes = steps
    .map((label, i) => {
      const x = x0 + i * gap, up = i % 2 === 0, f = n > 1 ? i / (n - 1) : 0;
      const first = i === 0, last = n > 1 && i === n - 1;
      // Each stop lights up as the moving dot reaches it, so the drawing reads as one request going through.
      const before = Math.max(f - 0.05, 0), after = Math.min(f + 0.16, 1);
      const keys = first ? [0, after, 1] : last ? [0, before, 1] : [0, before, f, after, 1];
      const vals = first ? [ACCENT, BG, BG] : last ? [BG, BG, ACCENT] : [BG, BG, ACCENT, BG, BG];
      return `<line x1="${x}" y1="${up ? y - 9 : y + 9}" x2="${x}" y2="${up ? y - 26 : y + 26}" stroke="${LINE}"/>
        <circle cx="${x}" cy="${y}" r="5.5" fill="${BG}" stroke="${ON}" stroke-width="1.2"><animate attributeName="fill" dur="${dur}s" repeatCount="indefinite" keyTimes="${keys.join(";")}" values="${vals.join(";")}"/></circle>
        <text x="${first ? x - 6 : last ? x + 6 : x}" y="${up ? y - 34 : y + 44}" text-anchor="${first ? "start" : last ? "end" : "middle"}" font-size="12" fill="#D6D4CE">${esc(label)}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" font-family="${FONT}" aria-hidden="true">
    <line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${ON}" stroke-opacity=".35"/>
    ${nodes}
    <circle r="3.2" fill="${ACCENT}"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M${x0} ${y} H${x1}"/></circle>
  </svg>`;
}

// The first frame of a project's storyboard: a small line drawing of the idea.
// One drawing per project id; a project without one simply shows its sentence.
const ringOfTools = Array.from({ length: 12 }, (_, k) => {
  const a = (k / 12) * Math.PI * 2 - Math.PI / 2;
  return [(100 + Math.cos(a) * 66).toFixed(1), (55 + Math.sin(a) * 40).toFixed(1)];
});
const SKETCH = {
  // One agent in the middle, reaching out to its tools; the one it is using now is lit.
  stocknetwork: `${ringOfTools.map(([x, y], k) => `<line x1="100" y1="55" x2="${x}" y2="${y}"${k === 2 ? ` stroke="${ACCENT}"` : ' stroke-opacity=".25"'}/>`).join("")}
    ${ringOfTools.map(([x, y], k) => `<rect x="${(x - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="8" height="8" rx="2" fill="#08080A"${k === 2 ? ` stroke="${ACCENT}"` : ""}/>`).join("")}
    <circle cx="100" cy="55" r="11" fill="#08080A" stroke="${ACCENT}"/><circle cx="100" cy="55" r="3" fill="${ACCENT}" stroke="none"/>`,
  // A customer's message, and the agent's answer.
  zorum: `<rect x="20" y="12" width="98" height="36" rx="8"/><path d="M34 48l-9 11 17-11"/>
    <line x1="34" y1="25" x2="96" y2="25" stroke-opacity=".45"/><line x1="34" y1="36" x2="74" y2="36" stroke-opacity=".45"/>
    <g stroke="${ACCENT}"><rect x="82" y="60" width="98" height="36" rx="8"/><path d="M166 96l9 11-17-11"/><path d="M96 78l7 7 13-14"/></g>
    <line x1="128" y1="78" x2="166" y2="78" stroke-opacity=".45"/>`,
  // Sound goes in, text comes out.
  whisper: `${[10, 22, 38, 18, 46, 28, 14, 34, 20, 8].map((h, k) => `<line x1="${20 + k * 8.5}" y1="${55 - h / 2}" x2="${20 + k * 8.5}" y2="${55 + h / 2}"/>`).join("")}
    <path d="M110 55h17m-6-6 6 6-6 6" stroke="${ACCENT}"/>
    <line x1="140" y1="41" x2="184" y2="41"/><line x1="140" y1="55" x2="176" y2="55"/><line x1="140" y1="69" x2="166" y2="69"/>`,
  // A calendar with one slot taken.
  buffsalon: `<rect x="48" y="16" width="104" height="82" rx="6"/><line x1="48" y1="36" x2="152" y2="36"/>
    <line x1="72" y1="9" x2="72" y2="23"/><line x1="128" y1="9" x2="128" y2="23"/>
    ${[0, 1, 2, 3].map((cx) => [0, 1, 2].map((cy) => (cx === 2 && cy === 1
      ? `<rect x="${60 + cx * 21}" y="${45 + cy * 16}" width="15" height="10" rx="2" fill="${ACCENT}" stroke="${ACCENT}"/>`
      : `<rect x="${60 + cx * 21}" y="${45 + cy * 16}" width="15" height="10" rx="2" stroke-opacity=".4"/>`)).join("")).join("")}`,
  // A sales chat, and the order it waits on until a person approves it.
  sales: `<rect x="14" y="14" width="96" height="82" rx="6"/><line x1="14" y1="29" x2="110" y2="29"/>
    <circle cx="24" cy="21.5" r="1.7"/><circle cx="31" cy="21.5" r="1.7"/>
    <rect x="24" y="38" width="54" height="15" rx="5" stroke-opacity=".45"/><rect x="46" y="62" width="54" height="22" rx="5" stroke="${ACCENT}"/>
    <line x1="54" y1="73" x2="88" y2="73" stroke="${ACCENT}" stroke-opacity=".6"/>
    <path d="M117 55h14m-6-6 6 6-6 6" stroke="${ACCENT}"/>
    <rect x="140" y="24" width="46" height="62" rx="5"/>
    <line x1="149" y1="37" x2="177" y2="37" stroke-opacity=".45"/><line x1="149" y1="47" x2="170" y2="47" stroke-opacity=".45"/>
    <g stroke="${ACCENT}"><rect x="149" y="60" width="28" height="15" rx="4"/><path d="M157 67.5l4 4 7-8"/></g>`,
  // Daily candles, with the day the model picked in orange.
  confluence: `${[[34, 52, 70, 58, 66], [52, 40, 62, 46, 56], [70, 46, 72, 50, 64], [88, 30, 58, 36, 50], [106, 24, 50, 28, 44], [124, 34, 60, 40, 54], [142, 18, 44, 22, 36], [160, 10, 36, 14, 28]]
    .map(([x, hi, lo, top, bottom], k) => `<line x1="${x}" y1="${hi}" x2="${x}" y2="${lo}"${k === 6 ? ` stroke="${ACCENT}"` : ' stroke-opacity=".6"'}/>
      <rect x="${x - 5}" y="${top}" width="10" height="${bottom - top}" rx="1.5"${k === 6 ? ` stroke="${ACCENT}" fill="${ACCENT}"` : ' fill="#08080A"'}/>`).join("")}
    <line x1="20" y1="94" x2="180" y2="94" stroke-opacity=".3"/>
    <path d="M142 54v24m-6-6 6 6 6-6" stroke="${ACCENT}"/>`,
  // Leads go into a funnel; one comes out, and a person approves it.
  symular: `<circle cx="64" cy="10" r="4" stroke-opacity=".6"/><circle cx="92" cy="7" r="4" stroke-opacity=".6"/><circle cx="118" cy="11" r="4" stroke-opacity=".6"/><circle cx="142" cy="8" r="4" stroke-opacity=".6"/>
    <path d="M44 22h112l-40 40v22h-32v-22z"/>
    <line x1="64" y1="34" x2="136" y2="34" stroke-opacity=".35"/>
    <circle cx="100" cy="98" r="5" stroke="${ACCENT}" fill="${ACCENT}"/>
    <path d="M118 96l6 6 12-13" stroke="${ACCENT}"/>`,
  // A pile of project documents becomes a sprint plan.
  construction: `<rect x="18" y="28" width="58" height="70" rx="3" stroke-opacity=".3"/><rect x="27" y="20" width="58" height="70" rx="3" stroke-opacity=".55"/>
    <rect x="36" y="12" width="58" height="70" rx="3" fill="#08080A"/>
    <line x1="46" y1="28" x2="84" y2="28" stroke-opacity=".45"/><line x1="46" y1="40" x2="84" y2="40" stroke-opacity=".45"/><line x1="46" y1="52" x2="72" y2="52" stroke-opacity=".45"/>
    <path d="M104 55h14m-6-6 6 6-6 6" stroke="${ACCENT}"/>
    <rect x="128" y="22" width="58" height="66" rx="5"/>
    <line x1="128" y1="36" x2="186" y2="36" stroke-opacity=".45"/>
    <line x1="136" y1="48" x2="160" y2="48" stroke="${ACCENT}" stroke-width="4"/>
    <line x1="150" y1="60" x2="176" y2="60" stroke-width="4" stroke-opacity=".55"/>
    <line x1="164" y1="72" x2="178" y2="72" stroke-width="4" stroke-opacity=".35"/>`,
};
export function sketch(p) {
  const d = SKETCH[p.id];
  if (!d) return "";
  return `<svg class="sketch" viewBox="0 0 200 110" preserveAspectRatio="xMidYMid meet" fill="none" stroke="${ON}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}
