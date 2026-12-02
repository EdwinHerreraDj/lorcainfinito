/**
 * Marca de agua para los documentos del fondo documental.
 *
 * Incrusta en la propia imagen (no es una capa CSS, viaja con el archivo):
 *   1. Una trama diagonal suave con «LORCA INFINITO ∞ FONDO DOCUMENTAL».
 *   2. El logotipo de Lorca Infinito, grande y translúcido, en el centro.
 *   3. Una franja añadida bajo el documento (no tapa nada) con el aviso de derechos.
 *
 * Uso:
 *   node scripts/marca-de-agua.mjs <original.jpg> <destino.jpg>
 * Ejemplo:
 *   node scripts/marca-de-agua.mjs investigacion/investigacion-1/foto.jpeg src/assets/investigacion/certificado-nestares-mendoza-1940.jpg
 *
 * Los originales sin marca NO deben subirse al repositorio (la carpeta investigacion/ está en .gitignore).
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const [origen, destino] = process.argv.slice(2);
if (!origen || !destino) {
  console.error('Uso: node scripts/marca-de-agua.mjs <original> <destino>');
  process.exit(1);
}

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOGO = path.join(raiz, 'legacy/assets/img/page-header/ph-1.png'); // logotipo en negro sobre blanco
const anio = new Date().getFullYear();

// ── Documento ───────────────────────────────────────────────────
// Se normaliza la orientación EXIF antes de medir y componer
const base = await sharp(origen).rotate().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = base.info;
const documento = sharp(base.data);

// ── Logotipo oscuro con fondo transparente ─────────────────────
// La opacidad de cada píxel sale de lo oscuro que es: el blanco desaparece,
// el negro y el rojo del logotipo se conservan.
async function logoTransparente(ancho, opacidad) {
  const { data, info } = await sharp(LOGO).trim({ threshold: 20 }).resize({ width: ancho }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    rgba[j] = r; rgba[j + 1] = g; rgba[j + 2] = b;
    rgba[j + 3] = Math.round((255 - Math.min(r, g, b)) * opacidad);
  }
  return sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

// ── Trama diagonal ──────────────────────────────────────────────
const fs = Math.round(W * 0.026); // tamaño del texto de la trama
// El ancho del patrón da cabida a dos lemas completos por fila (si no, se cortan)
const anchoLema = Math.round(33 * fs * 0.86);
const tile = { w: anchoLema * 2, h: Math.round(W * 0.2) };
const lema = 'LORCA INFINITO ∞ FONDO DOCUMENTAL';
const trama = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <pattern id="t" patternUnits="userSpaceOnUse" width="${tile.w}" height="${tile.h}" patternTransform="rotate(-28)">
      <text x="0" y="${tile.h * 0.35}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fs}" letter-spacing="${fs * 0.18}" fill="#5a0d10" fill-opacity="0.16">${lema}</text>
      <text x="${tile.w * 0.5}" y="${tile.h * 0.85}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fs}" letter-spacing="${fs * 0.18}" fill="#5a0d10" fill-opacity="0.16">${lema}</text>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#t)"/>
</svg>`;

// ── Franja de derechos (se añade debajo del documento) ─────────
const banda = Math.round(W * 0.095);
const franja = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${banda}">
  <rect width="100%" height="100%" fill="#0e0d0c"/>
  <rect width="100%" height="${Math.max(2, Math.round(W * 0.003))}" fill="#d0101a"/>
  <text x="${W * 0.035}" y="${banda * 0.62}" font-family="Georgia, serif" font-size="${banda * 0.42}" fill="#d0101a">∞</text>
  <text x="${W * 0.1}" y="${banda * 0.47}" font-family="Georgia, serif" font-style="italic" font-size="${banda * 0.27}" fill="#f4eee4">© ${anio} Lorca Infinito · Fondo documental</text>
  <text x="${W * 0.1}" y="${banda * 0.78}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${banda * 0.15}" letter-spacing="${banda * 0.025}" fill="#a8a095">LORCAINFINITO.ES · PROHIBIDA SU REPRODUCCIÓN SIN AUTORIZACIÓN</text>
</svg>`;

// ── Composición ────────────────────────────────────────────────
const logo = await logoTransparente(Math.round(W * 0.5), 0.11);
const { height: altoLogo } = await sharp(logo).metadata();

const conMarca = await documento
  .composite([
    { input: Buffer.from(trama), top: 0, left: 0 },
    { input: logo, top: Math.round((H - altoLogo) / 2), left: Math.round(W * 0.25) },
  ])
  .toBuffer();

await sharp(conMarca)
  .extend({ bottom: banda, background: '#0e0d0c' })
  .composite([{ input: Buffer.from(franja), top: H, left: 0 }])
  .withExif({
    IFD0: {
      Copyright: `© ${anio} Lorca Infinito. Fondo documental. Prohibida su reproducción sin autorización.`,
      Artist: 'Lorca Infinito · lorcainfinito.es',
    },
  })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(destino);

console.log(`Marca de agua aplicada: ${destino} (${W}×${H + banda})`);
