/**
 * Pure pixel logic for garment recolouring, shared by the worker and the main thread fallback.
 *
 * 1. Score every pixel by how close it is to the product's base colour.
 * 2. On a half resolution grid, find the garment body: the largest region that survives
 *    a morphological opening (thin straps and fringes are removed at this step).
 * 3. Grow the body back into thin connected parts such as straps, but never into other
 *    thick dark regions (hair, shoes, bags), so only the garment is selected.
 * 4. Repaint the selected pixels in the target colour, keeping the fabric's shading.
 */

export type RGB = [number, number, number];

export interface GarmentMask {
  weight: Float32Array;
  meanL: number;
  base: RGB;
}

const BLOCK = 2;
const OPEN_RADIUS = 3;
const HAIR_GUARD = 2;
const MIN_COVERAGE = 0.05;

export const hexToRgb = (hex: string): RGB => {
  const v = hex.replace("#", "");
  const n = parseInt(v.length === 3 ? v.split("").map((c) => c + c).join("") : v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const luma = (r: number, g: number, b: number) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Square min (erode) or max (dilate) filter, done as two separable passes. */
function morph(src: Uint8Array, w: number, h: number, r: number, dilate: boolean): Uint8Array {
  const tmp = new Uint8Array(w * h);
  const out = new Uint8Array(w * h);
  const hit = dilate ? 1 : 0;
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      let v = dilate ? 0 : 1;
      for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++) {
        if (src[row + k] === hit) {
          v = hit;
          break;
        }
      }
      // Pixels outside the image count as empty for erosion.
      if (!dilate && (x - r < 0 || x + r > w - 1)) v = 0;
      tmp[row + x] = v;
    }
  }
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      let v = dilate ? 0 : 1;
      for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) {
        if (tmp[k * w + x] === hit) {
          v = hit;
          break;
        }
      }
      if (!dilate && (y - r < 0 || y + r > h - 1)) v = 0;
      out[y * w + x] = v;
    }
  }
  return out;
}

/** Labels 4 connected regions of `mask`; returns labels and the id of the largest region. */
function largestRegion(mask: Uint8Array, w: number, h: number) {
  const label = new Int32Array(w * h);
  const stack = new Int32Array(w * h);
  let best = 0;
  let bestSize = 0;
  let next = 0;
  for (let s = 0; s < mask.length; s++) {
    if (!mask[s] || label[s]) continue;
    next++;
    let size = 0;
    let top = 0;
    stack[top++] = s;
    label[s] = next;
    while (top) {
      const c = stack[--top];
      size++;
      const cx = c % w;
      if (cx > 0 && mask[c - 1] && !label[c - 1]) (label[c - 1] = next), (stack[top++] = c - 1);
      if (cx < w - 1 && mask[c + 1] && !label[c + 1]) (label[c + 1] = next), (stack[top++] = c + 1);
      if (c >= w && mask[c - w] && !label[c - w]) (label[c - w] = next), (stack[top++] = c - w);
      if (c < w * (h - 1) && mask[c + w] && !label[c + w]) (label[c + w] = next), (stack[top++] = c + w);
    }
    if (size > bestSize) {
      bestSize = size;
      best = next;
    }
  }
  return { label, best, bestSize };
}

export function buildMask(data: Uint8ClampedArray, w: number, h: number, base: RGB): GarmentMask | null {
  const [br, bg, bb] = base;
  const baseL = luma(br, bg, bb);
  const off: RGB = [br - baseL, bg - baseL, bb - baseL];
  // Dark fabric shows highlights far above its swatch value, so allow a wider band upward.
  const upTol = baseL < 60 ? 75 : 45;
  const downTol = 45;

  // 1. Soft colour similarity per pixel.
  const weight = new Float32Array(w * h);
  for (let i = 0, p = 0; i < weight.length; i++, p += 4) {
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const L = luma(r, g, b);
    const dL = L - baseL;
    const lw = dL >= 0 ? 1 - smooth(upTol * 0.55, upTol, dL) : 1 - smooth(downTol * 0.55, downTol, -dL);
    if (lw <= 0) continue;
    const cr = r - L - off[0];
    const cg = g - L - off[1];
    const cb = b - L - off[2];
    weight[i] = lw * (1 - smooth(9, 20, Math.sqrt(cr * cr + cg * cg + cb * cb)));
  }

  // 2. Half resolution binary mask.
  const lw = Math.ceil(w / BLOCK);
  const lh = Math.ceil(h / BLOCK);
  const low = new Uint8Array(lw * lh);
  for (let y = 0; y < lh; y++) {
    for (let x = 0; x < lw; x++) {
      let sum = 0;
      let count = 0;
      for (let yy = y * BLOCK; yy < Math.min(h, y * BLOCK + BLOCK); yy++) {
        for (let xx = x * BLOCK; xx < Math.min(w, x * BLOCK + BLOCK); xx++) {
          sum += weight[yy * w + xx];
          count++;
        }
      }
      low[y * lw + x] = sum / count > 0.4 ? 1 : 0;
    }
  }

  // 3. Garment body = largest thick region.
  const opened = morph(morph(low, lw, lh, OPEN_RADIUS, false), lw, lh, OPEN_RADIUS, true);
  for (let i = 0; i < opened.length; i++) opened[i] &= low[i];
  const { label, best, bestSize } = largestRegion(opened, lw, lh);
  if (bestSize < lw * lh * MIN_COVERAGE) return null;

  // Other thick regions (hair, shoes) plus a guard band are off limits.
  const others = new Uint8Array(lw * lh);
  for (let i = 0; i < others.length; i++) others[i] = opened[i] && label[i] !== best ? 1 : 0;
  const blocked = morph(others, lw, lh, HAIR_GUARD, true);

  // 4. Grow from the body into thin connected parts (straps), 8 connected.
  const keep = new Uint8Array(lw * lh);
  const stack = new Int32Array(lw * lh);
  let top = 0;
  for (let i = 0; i < label.length; i++) {
    if (label[i] === best) {
      keep[i] = 1;
      stack[top++] = i;
    }
  }
  while (top) {
    const c = stack[--top];
    const cx = c % lw;
    const cy = (c - cx) / lw;
    for (let dy = -1; dy <= 1; dy++) {
      const ny = cy + dy;
      if (ny < 0 || ny >= lh) continue;
      for (let dx = -1; dx <= 1; dx++) {
        const nx = cx + dx;
        if (nx < 0 || nx >= lw) continue;
        const n = ny * lw + nx;
        if (!keep[n] && low[n] && !blocked[n]) {
          keep[n] = 1;
          stack[top++] = n;
        }
      }
    }
  }
  // Two cells of padding so anti aliased edges are covered, never reaching into other regions.
  const region = morph(keep, lw, lh, 2, true);
  for (let i = 0; i < region.length; i++) if (blocked[i]) region[i] = 0;

  // 5. Restrict to the garment region and measure the fabric's average colour.
  let sumL = 0;
  let sumW = 0;
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  for (let y = 0; y < h; y++) {
    const row = ((y / BLOCK) | 0) * lw;
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!region[row + ((x / BLOCK) | 0)]) {
        weight[i] = -1;
        continue;
      }
      const wt = weight[i];
      if (wt > 0.6) {
        const p = i * 4;
        sumL += luma(data[p], data[p + 1], data[p + 2]) * wt;
        sumR += data[p] * wt;
        sumG += data[p + 1] * wt;
        sumB += data[p + 2] * wt;
        sumW += wt;
      }
    }
  }
  if (!sumW) return null;
  const meanL = sumL / sumW;
  // The measured fabric colour, so the average garment pixel lands exactly on the swatch colour.
  const fabric: RGB = [sumR / sumW, sumG / sumW, sumB / sumW];

  // 6. Edge pixels mix fabric with skin or background. Inside the region, estimate how much
  // fabric each pixel holds from its brightness so the edge is repainted without a dark rim.
  // The curve keeps shaded skin beside the garment from picking up the new colour.
  const edgeTop = Math.min(235, meanL + 135);
  for (let i = 0, p = 0; i < weight.length; i++, p += 4) {
    if (weight[i] < 0) {
      weight[i] = 0;
      continue;
    }
    const L = luma(data[p], data[p + 1], data[p + 2]);
    const linear = Math.min(1, Math.max(0, (edgeTop - L) / (edgeTop - meanL - 15)));
    const alpha = Math.pow(linear, 1.6);
    if (alpha > weight[i]) weight[i] = alpha;
  }
  return { weight, meanL, base: fabric };
}

/** Returns a copy of `data` with the masked garment repainted in `target`. */
export function paint(data: Uint8ClampedArray, mask: GarmentMask, target: RGB): Uint8ClampedArray<ArrayBuffer> {
  const { weight, meanL, base } = mask;
  const dr = target[0] - base[0];
  const dg = target[1] - base[1];
  const db = target[2] - base[2];
  // Swapping only the fabric's share of each pixel keeps edges clean; lighter colours show
  // folds more strongly than black does, so the fabric's shading is deepened a little.
  const extra = 0.35;
  const out = new Uint8ClampedArray(data);
  for (let i = 0, p = 0; i < weight.length; i++, p += 4) {
    const wt = weight[i];
    if (wt <= 0.003) continue;
    const L = luma(data[p], data[p + 1], data[p + 2]);
    const shade = (Math.min(L, meanL + 45) - meanL) * extra;
    out[p] = data[p] + wt * (dr + shade);
    out[p + 1] = data[p + 1] + wt * (dg + shade);
    out[p + 2] = data[p + 2] + wt * (db + shade);
  }
  return out;
}
