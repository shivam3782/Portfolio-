import sharp from "sharp";
import { writeFile } from "node:fs/promises";
const many = (count, fn) =>
  Array.from({ length: count }, (_, i) => fn(i)).join("");
const frame = (content, w = 1200, h = 900) =>
  `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
const fill = (c) => `<rect width="100%" height="100%" fill="${c}"/>`;
const gradient = (a, b, id = "tone") =>
  `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
// Cover illustrations are generated once at build time, so the gallery ships no drawing library.
const paper = frame(
  gradient("#3a5cd9", "#081f79") +
    fill("url(#tone)") +
    gradient("#fffef3", "#a1b9fb", "sheet") +
    `<g transform="translate(1050 450)">
${many(
  28,
  (i) => `<g transform="rotate(${i * 4 - 57}) translate(${i * 15 - 203} -214)">
<path d="M-149 0H90L149 59V428H-149Z" stroke="#182976" stroke-width="2.5" fill="url(#sheet)"/>
<path d="M90 0v59h59" fill="#7199ef"/>
<g fill="#1b38ab"><rect x="-110" y="60" width="80" height="13"/>${many(9, (j) => `<rect x="-110" y="${126 + j * 19}" width="${j % 3 === 2 ? 122 : 218}" height="4"/>`)}
<circle cx="72" cy="351" r="27" fill="none" stroke="#1b38ab" stroke-width="4"/><path d="m60 351 9 9 15-20" stroke="#1b38ab" stroke-width="5" fill="none"/></g></g>`,
)}
</g>`,
  2100,
);
const letters = frame(
  gradient("#ffd292", "#ff744d") +
    fill("url(#tone)") +
    `<g transform="translate(600 450) rotate(-14)">${many(25, (i) => {
      const n = i % 5,
        m = Math.floor(i / 5);
      const accent = [6, 12, 13, 18].includes(i);
      return `<g transform="translate(${(n - 2) * 212} ${(m - 2) * 212}) rotate(${i === 12 ? 16 : 0})">
 <rect x="-99" y="-83" width="198" height="192" rx="19" fill="${accent ? "#161515" : "#d64d2a"}"/>
 <rect x="-99" y="-99" width="198" height="192" rx="19" fill="${accent ? "#292421" : "#ffac72"}"/>
 <text y="48" text-anchor="middle" font-size="148" font-family="Georgia,serif" fill="${accent ? "#fff3d7" : "#9b361b"}">${"ZBHVQAHFSLNY?GCRPEMXDUIOT"[i]}</text>
 </g>`;
    })}</g>`,
);
const leaves = frame(
  gradient("#e9edbd", "#c4da84") +
    fill("url(#tone)") +
    gradient("#143527", "#7eae33", "green") +
    `<g transform="translate(600 450) rotate(-35)">${many(26, (i) => `<g transform="rotate(${(i * 360) / 26})"><path d="M0 0Q-150-220 0-384Q140-229 0 0" fill="url(#green)" stroke="#daee9a" stroke-width="1.5"/><path d="M0-70V-384" stroke="#a9c968" stroke-width="2"/></g>`)}<circle r="46" fill="#ebeaaf"/></g>`,
);
const hills = frame(
  gradient("#efaf99", "#fff0d7") +
    fill("url(#tone)") +
    `<circle cx="680" cy="365" r="207" fill="#ff5532"/>` +
    many(88, (i) => {
      const curve = many(
        101,
        (j) =>
          `${j === 0 ? "M" : "L"}${12 * j} ${Math.round(342 + 7.6 * i + Math.cos(j * 0.053 + i * 0.058) * 100 + Math.sin(j * 0.091 - i * 0.044) * 53)}`,
      );
      return `<path d="${curve}V1120H0Z" stroke="#ffe9c7" stroke-width="1.7" fill="#1c4252"/>`;
    }),
);
const arch = frame(
  gradient("#dbd8ff", "#9185e7") +
    fill("url(#tone)") +
    many(
      14,
      (i) =>
        `<path transform="translate(${110 + i * 44} ${168 + i * 21}) scale(${1 - i * 0.037})" d="M0 820V360a360 360 0 1 1 720 0v460H612V360a252 252 0 1 0-504 0v460Z" fill="${i % 2 === 0 ? "#30237a" : "#e7dffe"}"/>`,
    ) +
    `<path transform="translate(760 510) rotate(32)" d="M0-120 83 99 0 60-83 99Z" fill="#fc5632" stroke="#40143b" stroke-width="4"/>`,
);
for (const [index, art] of [paper, letters, leaves, hills, arch].entries()) {
  await sharp(Buffer.from(art))
    .webp({ quality: 90 })
    .toFile("public/folio/print-" + index + ".webp");
}
const mark = frame(
  fill("#f9ebdc") +
    `<g transform="translate(96 96)">${many(12, (i) => `<path fill="#191915" transform="rotate(${i * 30})" d="M-7-18L-11-75H11L7-18Z"/>`)}</g>`,
  192,
  192,
);
await writeFile("public/favicon.svg", mark);
for (const [name, size] of [
  ["favicon-32", 32],
  ["apple-touch-icon", 180],
  ["icon-192", 192],
  ["icon-512", 512],
])
  await sharp(Buffer.from(mark))
    .resize(size)
    .png()
    .toFile("public/" + name + ".png");
const lettering = frame(
  `<g text-anchor="middle" fill="#171714"><text x="600" y="176" font-family="Georgia,serif" font-size="123" letter-spacing="-7">Shivam <tspan font-style="italic">Sharma</tspan></text><text x="600" y="241" font-size="25" font-family="Arial,sans-serif">Software engineer</text></g>`,
  1200,
  630,
);
await sharp("public/folio/meadow.webp")
  .resize(1200, 630)
  .composite([{ input: Buffer.from(lettering) }])
  .png({ palette: true, quality: 95 })
  .toFile("public/og-image.png");
