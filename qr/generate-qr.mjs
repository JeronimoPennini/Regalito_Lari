#!/usr/bin/env node
/**
 * Generador de código QR definitivo (SVG + PNG de alta resolución 1024x1024)
 * Sin dependencias externas.
 *
 * Uso:
 *   node qr/generate-qr.mjs "https://TU-USUARIO.github.io/TU-REPOSITORIO/"
 */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const inputUrl = (process.argv[2] || '').trim();

if (!inputUrl) {
  console.error('Error: Debés indicar la URL pública confirmada de GitHub Pages.');
  console.error('Ejemplo: node qr/generate-qr.mjs "https://usuario.github.io/Regalito_Lari/"');
  process.exit(1);
}

let parsed;
try {
  parsed = new URL(inputUrl);
} catch {
  console.error('Error: La URL ingresada no es válida.');
  process.exit(1);
}

const forbiddenHosts = ['localhost', '127.0.0.1', '0.0.0.0'];
if (forbiddenHosts.includes(parsed.hostname.toLowerCase()) || parsed.protocol !== 'https:') {
  console.error('Error: Solo se permite generar el QR con la URL pública HTTPS definitiva (no localhost ni URLs provisionales).');
  process.exit(1);
}

// ============================================================================
// Implementación compacta de QR Code (Modo Byte, ECC M, Versiones 1..10)
// ============================================================================
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(data.length + ecCount);
  res.set(data);
  for (let i = 0; i < data.length; i += 1) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j += 1) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

// Tabla ECC M para versiones 1..10: [totalCodewords, ecPerBlock, blocksG1, dataG1, blocksG2, dataG2]
const VERSION_M = {
  1: [26, 10, 1, 16, 0, 0],
  2: [44, 16, 1, 28, 0, 0],
  3: [70, 26, 1, 44, 0, 0],
  4: [100, 18, 2, 32, 0, 0],
  5: [134, 24, 2, 43, 0, 0],
  6: [172, 16, 4, 27, 0, 0],
  7: [196, 18, 4, 31, 0, 0],
  8: [242, 22, 2, 38, 2, 39],
  9: [292, 22, 3, 36, 2, 37],
  10: [346, 26, 4, 43, 1, 44]
};

const ALIGN_POS = {
  1: [],
  2: [6, 18],
  3: [6, 22],
  4: [6, 26],
  5: [6, 30],
  6: [6, 34],
  7: [6, 22, 38],
  8: [6, 24, 42],
  9: [6, 26, 46],
  10: [6, 28, 50]
};

function encodeQR(text) {
  const bytes = Buffer.from(text, 'utf8');
  let version = 0;
  for (let v = 1; v <= 10; v += 1) {
    const [, , b1, d1, b2, d2] = VERSION_M[v];
    const capacityBytes = b1 * d1 + b2 * d2 - (v < 10 ? 2 : 3);
    if (bytes.length <= capacityBytes) {
      version = v;
      break;
    }
  }
  if (!version) {
    throw new Error('La URL es demasiado larga para este generador (máx. ~210 bytes).');
  }

  const [totalCw, ecPerBlock, b1, d1, b2, d2] = VERSION_M[version];
  const totalDataCw = b1 * d1 + b2 * d2;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >> i) & 1);
    }
  };

  // Modo Byte (0100)
  pushBits(0b0100, 4);
  pushBits(bytes.length, version < 10 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);

  // Terminador y relleno
  const maxBits = totalDataCw * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  pushBits(0, termLen);
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j += 1) val = (val << 1) | bits[i + j];
    codewords.push(val);
  }
  let padToggle = true;
  while (codewords.length < totalDataCw) {
    codewords.push(padToggle ? 0xec : 0x11);
    padToggle = !padToggle;
  }

  // Bloques y Reed-Solomon
  const blocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let i = 0; i < b1; i += 1) {
    const slice = codewords.slice(offset, offset + d1);
    blocks.push(slice);
    ecBlocks.push(rsEncode(slice, ecPerBlock));
    offset += d1;
  }
  for (let i = 0; i < b2; i += 1) {
    const slice = codewords.slice(offset, offset + d2);
    blocks.push(slice);
    ecBlocks.push(rsEncode(slice, ecPerBlock));
    offset += d2;
  }

  const finalBytes = [];
  const maxDataLen = Math.max(d1, d2);
  for (let i = 0; i < maxDataLen; i += 1) {
    for (const blk of blocks) {
      if (i < blk.length) finalBytes.push(blk[i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i += 1) {
    for (const ec of ecBlocks) {
      finalBytes.push(ec[i]);
    }
  }

  const size = version * 4 + 17;
  const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const reserved = Array.from({ length: size }, () => new Uint8Array(size));

  const setModule = (r, c, val, isRes = true) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    mat[r][c] = val ? 1 : 0;
    if (isRes) reserved[r][c] = 1;
  };

  const placeFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const on =
          dr >= 0 &&
          dr <= 6 &&
          dc >= 0 &&
          dc <= 6 &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setModule(r, c, on, true);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    setModule(6, i, i % 2 === 0, true);
    setModule(i, 6, i % 2 === 0, true);
  }

  // Alignment patterns
  const pos = ALIGN_POS[version];
  for (const r of pos) {
    for (const c of pos) {
      if (reserved[r][c]) continue;
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const on = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
          setModule(r + dr, c + dc, on, true);
        }
      }
    }
  }

  // Reservar formato + dark module
  setModule(size - 8, 8, 1, true);
  for (let i = 0; i < 9; i += 1) {
    if (!reserved[8][i]) setModule(8, i, 0, true);
    if (!reserved[i][8]) setModule(i, 8, 0, true);
  }
  for (let i = 0; i < 8; i += 1) {
    setModule(8, size - 1 - i, 0, true);
    if (i < 7) setModule(size - 1 - i, 8, 0, true);
  }

  // Version info (>= 7)
  if (version >= 7) {
    let vBits = version << 12;
    const g = 0x1f25;
    for (let i = 17; i >= 12; i -= 1) {
      if ((vBits >> i) & 1) vBits ^= g << (i - 12);
    }
    const fullV = (version << 12) | vBits;
    for (let i = 0; i < 18; i += 1) {
      const bit = (fullV >> i) & 1;
      const r = Math.floor(i / 3);
      const c = size - 11 + (i % 3);
      setModule(r, c, bit, true);
      setModule(c, r, bit, true);
    }
  }

  // Colocar bits de datos
  const allBits = [];
  for (const b of finalBytes) {
    for (let i = 7; i >= 0; i -= 1) allBits.push((b >> i) & 1);
  }

  let bitIdx = 0;
  let up = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col -= 1;
    for (let i = 0; i < size; i += 1) {
      const r = up ? size - 1 - i : i;
      for (const c of [col, col - 1]) {
        if (!reserved[r][c]) {
          const b = bitIdx < allBits.length ? allBits[bitIdx] : 0;
          bitIdx += 1;
          mat[r][c] = b;
        }
      }
    }
    up = !up;
  }

  // Máscara 0: (r + c) % 2 === 0
  const maskId = 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (!reserved[r][c] && (r + c) % 2 === 0) {
        mat[r][c] ^= 1;
      }
    }
  }

  // Formato (ECC M = 00, Mask 0 = 000 -> data = 00000)
  const fmtData = (0b00 << 3) | maskId;
  let rem = fmtData << 10;
  const fmtGen = 0x537;
  for (let i = 14; i >= 10; i -= 1) {
    if ((rem >> i) & 1) rem ^= fmtGen << (i - 10);
  }
  const fmt = ((fmtData << 10) | rem) ^ 0x5412;

  for (let i = 0; i < 6; i += 1) {
    const bit = (fmt >> (14 - i)) & 1;
    mat[8][i] = bit;
    mat[size - 1 - i][8] = bit;
  }
  mat[8][7] = (fmt >> 8) & 1;
  mat[size - 7][8] = (fmt >> 8) & 1;
  mat[8][8] = (fmt >> 7) & 1;
  mat[8][size - 8] = (fmt >> 7) & 1;
  mat[7][8] = (fmt >> 6) & 1;
  mat[8][size - 7] = (fmt >> 6) & 1;
  for (let i = 9; i < 15; i += 1) {
    const bit = (fmt >> (14 - i)) & 1;
    mat[14 - i][8] = bit;
    mat[8][size - 15 + i] = bit;
  }

  return mat;
}

// ============================================================================
// Exportadores SVG y PNG (1024x1024)
// ============================================================================
function buildSvg(matrix) {
  const n = matrix.length;
  const quiet = 4;
  const total = n + quiet * 2;
  let paths = '';
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (matrix[r][c] === 1) {
        paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">`,
    `<rect width="${total}" height="${total}" fill="#FCF8F0"/>`,
    `<path d="${paths}" fill="#45372F"/>`,
    `</svg>`
  ].join('\n');
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i];
    for (let k = 0; k < 8; k += 1) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crcBuf]);
}

function buildPng(matrix, targetPx = 1024) {
  const n = matrix.length;
  const quiet = 4;
  const modules = n + quiet * 2;
  const scale = Math.max(8, Math.floor(targetPx / modules));
  const size = modules * scale;

  const raw = Buffer.alloc(size * (1 + size * 3));
  const bg = [252, 248, 240]; // #FCF8F0
  const fg = [69, 55, 47];    // #45372F

  for (let y = 0; y < size; y += 1) {
    const rowStart = y * (1 + size * 3);
    raw[rowStart] = 0; // filter none
    const mr = Math.floor(y / scale) - quiet;
    for (let x = 0; x < size; x += 1) {
      const mc = Math.floor(x / scale) - quiet;
      const isDark = mr >= 0 && mr < n && mc >= 0 && mc < n && matrix[mr][mc] === 1;
      const [r, g, b] = isDark ? fg : bg;
      const idx = rowStart + 1 + x * 3;
      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB

  const idat = zlib.deflateSync(raw);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

const matrix = encodeQR(parsed.toString());
const svgOut = path.join(__dirname, 'codigo-qr.svg');
const pngOut = path.join(__dirname, 'codigo-qr.png');

fs.writeFileSync(svgOut, buildSvg(matrix), 'utf8');
fs.writeFileSync(pngOut, buildPng(matrix, 1024));

console.log('QR definitivo generado correctamente:');
console.log(`- SVG: ${svgOut}`);
console.log(`- PNG (alta resolución): ${pngOut}`);
console.log('Abrí qr/tarjeta-imprimible.html en tu navegador para imprimir la tarjeta.');
