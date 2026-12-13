/**
 * Minimal PNG encoder + tiny rasteriser for the brand favicon.
 *
 * ImageMagick in this build environment has no SVG delegate, so the favicon is
 * drawn directly from primitives and written as a PNG with zlib. Keeps the
 * build dependency-free (Node core only).
 */
import { deflateSync } from 'node:zlib';

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
};

/** Encode RGBA pixel data (Uint8ClampedArray, rows of width*4) as a PNG. */
export function encodePng(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // no filter
    Buffer.from(rgba.buffer, rgba.byteOffset + y * stride, stride).copy(raw, y * (stride + 1) + 1);
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const hex = (value) => [
  parseInt(value.slice(1, 3), 16),
  parseInt(value.slice(3, 5), 16),
  parseInt(value.slice(5, 7), 16),
];

/**
 * Draw the SKYLOFTS monogram: an ink field, a brass hairline top and bottom,
 * a slim Bodoni-like "A" and a brass stem — the same device as the wordmark.
 */
export function drawMonogram(size) {
  const px = new Uint8ClampedArray(size * size * 4);
  const ink = hex('#0b0a10');
  const brass = hex('#d2b078');
  const paper = hex('#fbf8f3');
  const s = size / 64; // author at 64 units

  const plot = (x, y, [r, g, b], alpha = 1) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    const a = alpha;
    px[i] = px[i] * (1 - a) + r * a;
    px[i + 1] = px[i + 1] * (1 - a) + g * a;
    px[i + 2] = px[i + 2] * (1 - a) + b * a;
    px[i + 3] = Math.max(px[i + 3], Math.round(255 * a));
  };

  // Background with 4px radius (in 64-unit space)
  const radius = 4 * s;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = Math.max(radius - x, 0, x - (size - 1 - radius));
      const dy = Math.max(radius - y, 0, y - (size - 1 - radius));
      const dist = Math.hypot(dx, dy);
      if (dist > radius) continue;
      plot(x, y, ink, dist > radius - 1 ? 0.85 : 1);
    }
  }

  const fillRect = (x0, y0, w, h, colour) => {
    for (let y = Math.round(y0 * s); y < Math.round((y0 + h) * s); y++)
      for (let x = Math.round(x0 * s); x < Math.round((x0 + w) * s); x++) plot(x, y, colour);
  };

  // Hairlines
  fillRect(10, 12, 44, 1 * Math.max(s, 0.6), brass);
  fillRect(10, 51, 44, 1 * Math.max(s, 0.6), brass);

  // "A" — two diagonals and a crossbar
  const line = (x1, y1, x2, y2, colour, thickness) => {
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) * s * 2;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = (x1 + (x2 - x1) * t) * s;
      const cy = (y1 + (y2 - y1) * t) * s;
      const r = (thickness * s) / 2;
      for (let oy = -Math.ceil(r); oy <= Math.ceil(r); oy++)
        for (let ox = -Math.ceil(r); ox <= Math.ceil(r); ox++) {
          const d = Math.hypot(ox, oy);
          if (d <= r) plot(Math.round(cx + ox), Math.round(cy + oy), colour, Math.min(1, r - d + 0.6));
        }
    }
  };

  line(31.5, 18, 22.5, 46.5, paper, 2.6);
  line(31.5, 18, 40.5, 46.5, paper, 2.6);
  line(25.4, 37.4, 37.6, 37.4, paper, 2.0);

  // Brass stem
  fillRect(43.4, 18, 1.4, 28.5, brass);

  return encodePng(size, size, px);
}
