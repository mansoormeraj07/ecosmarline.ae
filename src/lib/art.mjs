// Architectural line drawings used as illustrations (never presented as project photos).
// Stroke colour comes from CSS (currentColor) so they adapt to light/dark sections.

const frame = (inner, label, extra = '') =>
  `<svg class="art ${extra}" viewBox="0 0 800 560" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const ground = `<path d="M40 500H760" opacity=".5"/><path d="M90 520H710" opacity=".25"/>`;
const sun = `<circle class="art-sun" cx="640" cy="110" r="38" stroke="var(--bronze)" opacity=".9"/>`;

// Bioclimatic pergola in perspective. Blades are thin parallelograms that "open" (scaleY) in a loop,
// while the floor shadow lightens in sync. Pure SVG + CSS; static when reduced motion is on.
export const louvreArt = (() => {
  const n = 12;
  const F = { l: 150, r: 590, y: 222 };       // front top edge
  const B = { dx: 110, dy: -104 };             // offset to back edge
  const blades = Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    const x1 = F.l + 14 + B.dx * t, x2 = F.r - 14 + B.dx * t, y = F.y + B.dy * t;
    const hh = 8.2, sx = 4.4;
    return `<polygon class="blade" style="--i:${i}" points="${x1},${y} ${x2},${y} ${x2 + sx},${y - hh} ${x1 + sx},${y - hh}" fill="currentColor" fill-opacity=".16"/>`;
  }).join('');
  const tiles = Array.from({ length: 9 }, (_, i) => `<path d="M${90 + i * 80} 560 L${190 + i * 66} 470" opacity=".14"/>`).join('');
  return frame(
    `<circle class="art-sun" cx="650" cy="80" r="34" stroke="var(--bronze)" stroke-width="1.4"/>
    <path d="M40 470H770" opacity=".35"/>${tiles}<path d="M20 520H790" opacity=".14"/>
    <polygon class="art-shadow" points="214,535 668,535 770,452 316,452" fill="currentColor" stroke="none"/>
    <path d="M${F.l} ${F.y}H${F.r}L${F.r + B.dx} ${F.y + B.dy}H${F.l + B.dx}Z"/>
    <path d="M${F.l} ${F.y + 16}H${F.r}L${F.r + B.dx} ${F.y + B.dy + 16}" opacity=".7"/>
    <path d="M${F.l} ${F.y}V${F.y + 16}M${F.r} ${F.y}V${F.y + 16}M${F.r + B.dx} ${F.y + B.dy}V${F.y + B.dy + 16}"/>
    ${blades}
    <path d="M${F.l} ${F.y + 16}V520M${F.l + 12} ${F.y + 16}V520M${F.r} ${F.y + 16}V520M${F.r - 12} ${F.y + 16}V520"/>
    <path d="M${F.r + B.dx} ${F.y + B.dy + 16}V430M${F.r + B.dx - 10} ${F.y + B.dy + 20}V432" opacity=".8"/>
    <path d="M${F.l + B.dx} ${F.y + B.dy + 16}V430" opacity=".3"/>
    <path d="M${F.l + 4} 520v-2M${F.r - 8} 520" opacity=".6"/>
    <path d="M268 440h196l26 -18h-196zM268 440v34h196v-34M464 474l26 -18v-34" opacity=".85"/>
    <path d="M286 474v14M446 474v14" opacity=".6"/>
    <path d="M330 498h90l14 -10h-90z" opacity=".6"/>
    <path d="M512 452h44v52h-44zM512 452l10 -8h44l-10 8M556 504l10 -8v-52" opacity=".55"/>
    <path d="M86 520c6-70 22-120 30-170M116 350c-30 6-52 26-58 52M116 372c26-2 46 14 54 38M112 400c-22 4-34 20-36 38M110 424c18 2 30 12 36 28" opacity=".5"/>
    <path d="M66 520h44l-6 -38h-32z" opacity=".5"/>`,
    'Line drawing of a bioclimatic louvred pergola over a terrace lounge',
    'art-louvre'
  );
})();

export const fixedArt = frame(
  `${sun}${ground}
  <path d="M160 210H640M160 222H640" />
  ${Array.from({ length: 16 }, (_, i) => `<path d="M${178 + i * 29} 196V236" opacity=".8"/>`).join('')}
  <path d="M180 222V500M620 222V500M188 236V500M612 236V500" />
  ${Array.from({ length: 12 }, (_, i) => `<path d="M${190 + i * 38} 500l20 -6" opacity=".2"/>`).join('')}
  <path d="M300 450h200v20H300zM320 470v30M480 470v30" opacity=".6"/>`,
  'Line drawing of a fixed aluminium slatted pergola'
);

export const glassRoofArt = frame(
  `${sun}${ground}
  <path d="M120 170H520V500" />
  <path d="M520 220L700 250V500M520 220H120" opacity=".9"/>
  <path d="M520 232L700 262" opacity=".4"/>
  ${Array.from({ length: 5 }, (_, i) => `<path d="M${560 + i * 30} ${226 + i * 5}V${238 + i * 5}" opacity=".5"/>`).join('')}
  <path d="M540 260l140 20M560 300l120 16" opacity=".22"/>
  <path d="M700 250V500" />
  <path d="M190 260h120v170H190zM250 260v170" opacity=".6"/>
  <path d="M560 470h100" opacity=".5"/>`,
  'Line drawing of a glass-roof pergola attached to a villa'
);

export const glassRoomArt = frame(
  `${sun}${ground}
  <path d="M150 190L420 150L700 190V500H150Z"/>
  <path d="M150 190L700 190" opacity=".6"/>
  ${[260, 370, 480, 590].map((x) => `<path d="M${x} 190V500" />`).join('')}
  <path d="M175 230l50 -24M285 240l60 -30M395 250l55 -28M505 236l50 -24M615 246l55 -26" opacity=".25"/>
  <path d="M300 430h160v30H300zM320 460v40M440 460v40" opacity=".6"/>
  <path d="M540 410c0-30 70-30 70 0v60h-70z" opacity=".5"/>`,
  'Line drawing of a glass room enclosure'
);

export const slidingArt = frame(
  `${sun}${ground}
  <path d="M110 150H690V500H110Z"/>
  <path d="M110 162H690M110 488H690" opacity=".45"/>
  <path d="M260 162V488M410 162V488" />
  <path class="art-slide" d="M410 162V488M560 162V488" />
  <path d="M140 220l60 -40M300 220l60 -40M440 230l70 -48" opacity=".22"/>
  <path d="M600 330h40" />
  <path d="M600 520h-460" opacity=".3"/>`,
  'Line drawing of minimal sliding glass walls opening onto a terrace'
);

export const artFor = {
  louvre: louvreArt,
  fixed: fixedArt,
  glassRoof: glassRoofArt,
  glassRoom: glassRoomArt,
  sliding: slidingArt,
};
