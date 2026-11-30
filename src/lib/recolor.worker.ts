/// <reference lib="webworker" />
import { buildMask, hexToRgb, paint, type GarmentMask } from "./recolorCore";

/** First message for a photo carries its decoded bitmap; later ones only name it. */
interface Job {
  id: number;
  key: string;
  bitmap?: ImageBitmap;
  baseHex: string;
  targetHex: string;
  maxWidth: number;
}

interface Source {
  w: number;
  h: number;
  data: Uint8ClampedArray;
  masks: Map<string, GarmentMask | null>;
}

const sources = new Map<string, Source>();

function readBitmap(bitmap: ImageBitmap, maxWidth: number): Source {
  const scale = Math.min(1, maxWidth / bitmap.width);
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = new OffscreenCanvas(w, h);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no 2d context");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return { w, h, data: ctx.getImageData(0, 0, w, h).data, masks: new Map() };
}

self.onmessage = async (e: MessageEvent<Job>) => {
  const { id, key, bitmap, baseHex, targetHex, maxWidth } = e.data;
  try {
    let s = sources.get(key);
    if (!s) {
      if (!bitmap) throw new Error("missing bitmap");
      s = readBitmap(bitmap, maxWidth);
      sources.set(key, s);
    } else if (bitmap) {
      bitmap.close();
    }
    if (!s.masks.has(baseHex)) s.masks.set(baseHex, buildMask(s.data, s.w, s.h, hexToRgb(baseHex)));
    const mask = s.masks.get(baseHex);
    if (!mask) {
      self.postMessage({ id, blob: null });
      return;
    }
    const pixels = paint(s.data, mask, hexToRgb(targetHex));
    const canvas = new OffscreenCanvas(s.w, s.h);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no 2d context");
    ctx.putImageData(new ImageData(pixels, s.w, s.h), 0, 0);
    const blob = await canvas.convertToBlob({ type: "image/jpeg", quality: 0.92 });
    self.postMessage({ id, blob });
  } catch {
    self.postMessage({ id, blob: null });
  }
};
