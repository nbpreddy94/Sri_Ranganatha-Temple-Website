// Generates public/images/temple-hero.svg — an illustrative gopuram placeholder.
const fs = require("fs");
const path = require("path");

const W = 480, H = 640, cx = 240;
let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Illustration of a temple gopuram">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3DDB8"/><stop offset="0.6" stop-color="#FAEFD9"/><stop offset="1" stop-color="#FBF6EA"/></linearGradient>
  <linearGradient id="tier" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9A074"/><stop offset="0.5" stop-color="#E3C39A"/><stop offset="1" stop-color="#BE9569"/></linearGradient>
  <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6A82A"/><stop offset="1" stop-color="#9A6F08"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<circle cx="${cx}" cy="250" r="190" fill="#F8E4BF" opacity="0.55"/>
<circle cx="${cx}" cy="250" r="130" fill="#FBEBCB" opacity="0.7"/>
`;
// ground
s += `<rect x="0" y="560" width="${W}" height="80" fill="#DCCFB8"/><rect x="0" y="560" width="${W}" height="4" fill="#B8860B" opacity="0.5"/>`;
// side halls
s += `<rect x="20" y="500" width="150" height="60" fill="#D8BE98"/><rect x="310" y="500" width="150" height="60" fill="#D8BE98"/>`;
for (let i = 0; i < 6; i++) {
  s += `<rect x="${34 + i * 24}" y="515" width="12" height="45" rx="6" fill="#8C6B45" opacity="0.6"/>`;
  s += `<rect x="${322 + i * 24}" y="515" width="12" height="45" rx="6" fill="#8C6B45" opacity="0.6"/>`;
}
s += `<rect x="14" y="492" width="162" height="10" fill="url(#brass)"/><rect x="304" y="492" width="162" height="10" fill="url(#brass)"/>`;

// plinth
s += `<rect x="100" y="525" width="280" height="35" fill="#BFA57F"/><rect x="92" y="518" width="296" height="9" fill="url(#brass)"/>`;

// tiers (bottom to top)
const tiers = [
  { y: 430, h: 88, w: 230 },
  { y: 372, h: 58, w: 196 },
  { y: 322, h: 50, w: 164 },
  { y: 278, h: 44, w: 134 },
  { y: 240, h: 38, w: 106 },
  { y: 208, h: 32, w: 80 },
];
tiers.forEach((t, idx) => {
  const x = cx - t.w / 2;
  s += `<rect x="${x}" y="${t.y}" width="${t.w}" height="${t.h}" fill="url(#tier)"/>`;
  s += `<rect x="${x - 8}" y="${t.y - 6}" width="${t.w + 16}" height="9" fill="url(#brass)"/>`;
  s += `<rect x="${x - 4}" y="${t.y + t.h - 3}" width="${t.w + 8}" height="5" fill="#A98657"/>`;
  // pilasters + niches
  const n = Math.max(3, 7 - idx);
  const gap = t.w / (n + 1);
  for (let i = 1; i <= n; i++) {
    const nx = x + gap * i;
    const nw = Math.min(16, gap * 0.45);
    const nh = t.h * 0.55;
    const ny = t.y + (t.h - nh) / 2 + 2;
    s += `<path d="M${nx - nw / 2} ${ny + nh}V${ny + nw / 2}a${nw / 2} ${nw / 2} 0 0 1 ${nw} 0V${ny + nh}z" fill="#6E4F31" opacity="0.75"/>`;
    s += `<rect x="${nx - 1}" y="${ny + nh * 0.35}" width="2" height="${nh * 0.3}" fill="#E6C073" opacity="0.9"/>`;
  }
});
// gate door
s += `<path d="M${cx - 30} 518V470a30 30 0 0 1 60 0V518z" fill="#4A2E1A"/><path d="M${cx - 22} 518V474a22 22 0 0 1 44 0V518z" fill="#2A1A0F"/>`;
s += `<path d="M${cx - 36} 518V470a36 36 0 0 1 72 0V518" fill="none" stroke="#D6A82A" stroke-width="3"/>`;
// vaulted roof
s += `<path d="M${cx - 34} 208c0-34 12-52 34-52s34 18 34 52z" fill="url(#tier)"/><path d="M${cx - 38} 210h76v7h-76z" fill="url(#brass)"/>`;
for (let i = -2; i <= 2; i++) s += `<path d="M${cx + i * 12} 208V170" stroke="#A98657" stroke-width="1.5" opacity="0.6"/>`;
// kalasams
for (const dx of [-22, 0, 22]) {
  const top = dx === 0 ? 132 : 150;
  s += `<rect x="${cx + dx - 1.5}" y="${top + 6}" width="3" height="14" fill="#9A6F08"/>`;
  s += `<ellipse cx="${cx + dx}" cy="${top + 4}" rx="6" ry="8" fill="url(#brass)"/>`;
  s += `<path d="M${cx + dx} ${top - 12}l3 7h-6z" fill="#D6A82A"/>`;
}
// bunting garland
s += `<path d="M${cx - 60} 410q60 26 120 0" fill="none" stroke="#9B2226" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>`;
// steps
s += `<rect x="150" y="560" width="180" height="8" fill="#CBB690"/><rect x="138" y="568" width="204" height="8" fill="#C0AA82"/><rect x="126" y="576" width="228" height="8" fill="#B49D74"/>`;
s += `</svg>`;

const out = path.join(__dirname, "..", "public", "images", "temple-hero.svg");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, s);
console.log("wrote", out, s.length);
