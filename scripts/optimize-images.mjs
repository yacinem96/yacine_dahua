// Optimise les photos sources de /images vers src/assets (importées par next/image)
// et génère les icônes + l'image de partage (Open Graph).
// Usage : node scripts/optimize-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = "images";
const OUT = "src/assets";
const APP = "src/app";

await mkdir(OUT, { recursive: true });

/** [fichier source, nom de sortie, largeur max] */
const photos = [
  ["store.jpg", "store.jpg", 1400],
  ["t1.jpg", "work-cabinet-monitor.jpg", 960],
  ["t2.jpg", "work-wall-cabinet.jpg", 1000],
  ["t3.jpg", "work-cabinet-power.jpg", 1000],
  ["t4.jpg", "work-control-screen.jpg", 1800],
  ["p1.png", "product-kit-xvr-4ch.jpg", 1536],
  ["p2.jpg", "product-dome-dual-light.jpg", 1200],
  ["p3.jpg", "product-bullet-dual-light.jpg", 1200],
  ["p4.jpg", "product-visiophone.jpg", 1600],
];

for (const [src, out, width] of photos) {
  const info = await sharp(path.join(SRC, src))
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(OUT, out));
  console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} Ko`);
}

// Logo : rend transparent le blanc à l'extérieur de l'anneau rouge
// (remplissage depuis les bords), l'intérieur du badge reste blanc.
const { data, info } = await sharp(path.join(SRC, "logo.png"))
  .resize({ width: 640 })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width: w, height: h } = info;
const isLight = (i) => data[i] > 225 && data[i + 1] > 225 && data[i + 2] > 225;
const seen = new Uint8Array(w * h);
const stack = [];
for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
while (stack.length) {
  const p = stack.pop();
  if (seen[p]) continue;
  seen[p] = 1;
  const i = p * 4;
  if (!isLight(i)) continue;
  data[i + 3] = 0;
  const x = p % w;
  const y = (p - x) / w;
  if (x > 0) stack.push(p - 1);
  if (x < w - 1) stack.push(p + 1);
  if (y > 0) stack.push(p - w);
  if (y < h - 1) stack.push(p + w);
}

const logo = sharp(data, { raw: { width: w, height: h, channels: 4 } }).png();
await logo.clone().toFile(path.join(OUT, "logo.png"));
console.log(`logo.png  ${w}x${h}`);

// Icône du site (carrée, fond transparent) et icône Apple (fond blanc)
const logoBuffer = await logo.toBuffer();
const side = Math.max(w, h);
const square = await sharp({
  create: { width: side, height: side, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite([{ input: logoBuffer, gravity: "center" }])
  .png()
  .toBuffer();

await sharp(square).resize(256, 256).png({ palette: true }).toFile(path.join(APP, "icon.png"));
await sharp(square)
  .resize(160, 160)
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .png()
  .toFile(path.join(APP, "apple-icon.png"));

// Image de partage (WhatsApp, Facebook) : l'affiche du client entière en 1200x630,
// posée sur une version floutée d'elle-même pour combler les côtés.
const flyer = path.join(SRC, "prestation.png");
const backdrop = await sharp(flyer).resize(1200, 630, { fit: "fill" }).blur(30).toBuffer();
const front = await sharp(flyer).resize(1200, 630, { fit: "inside" }).toBuffer();
// Une copie par langue : chaque page a sa propre mise en page racine,
// une image placée à la racine de app/ ne serait pas reprise.
const og = await sharp(backdrop)
  .composite([{ input: front, gravity: "center" }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toBuffer();
for (const dir of ["(fr)", path.join("(ar)", "ar")]) {
  await sharp(og).toFile(path.join(APP, dir, "opengraph-image.jpg"));
}
console.log("icon.png, apple-icon.png, opengraph-image.jpg");
