/**
 * Garment recolouring API.
 *
 * Repaints only the garment in a product photo; background, skin, hair and shoes stay
 * untouched. The page decodes the photo, and a Web Worker does the pixel work and JPEG
 * encoding so scrolling and clicks never stutter. Browsers without OffscreenCanvas fall
 * back to the main thread. Results are cached as blob URLs.
 */
import { buildMask, hexToRgb, paint } from "./recolorCore";

const MAX_WIDTH = 1300;
const cache = new Map<string, Promise<string | null>>();
const images = new Map<string, Promise<HTMLImageElement>>();
const sentToWorker = new Map<string, Promise<void>>();

let worker: Worker | null | undefined;
let jobId = 0;
const pending = new Map<number, (blob: Blob | null) => void>();

function getWorker(): Worker | null {
  if (worker !== undefined) return worker;
  try {
    if (
      typeof Worker === "undefined" ||
      typeof OffscreenCanvas === "undefined" ||
      typeof createImageBitmap === "undefined"
    ) {
      throw new Error("unsupported");
    }
    worker = new Worker(new URL("./recolor.worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (e: MessageEvent<{ id: number; blob: Blob | null }>) => {
      pending.get(e.data.id)?.(e.data.blob);
      pending.delete(e.data.id);
    };
    worker.onerror = () => {
      pending.forEach((resolve) => resolve(null));
      pending.clear();
      worker = null;
    };
  } catch {
    worker = null;
  }
  return worker;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  let p = images.get(src);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
    images.set(src, p);
  }
  return p;
}

function send(w: Worker, src: string, bitmap: ImageBitmap | undefined, baseHex: string, targetHex: string) {
  return new Promise<Blob | null>((resolve) => {
    const id = ++jobId;
    pending.set(id, resolve);
    w.postMessage({ id, key: src, bitmap, baseHex, targetHex, maxWidth: MAX_WIDTH }, bitmap ? [bitmap] : []);
  });
}

async function viaWorker(w: Worker, src: string, baseHex: string, targetHex: string): Promise<Blob | null> {
  const img = await loadImage(src);
  const ready = sentToWorker.get(src);
  if (ready) {
    // The photo is already in the worker, or on its way; messages stay in order.
    await ready;
    return send(w, src, undefined, baseHex, targetHex);
  }
  let markSent!: () => void;
  sentToWorker.set(src, new Promise<void>((resolve) => (markSent = resolve)));
  try {
    const bitmap = await createImageBitmap(img);
    const result = send(w, src, bitmap, baseHex, targetHex);
    markSent();
    return result;
  } catch (err) {
    sentToWorker.delete(src);
    markSent();
    throw err;
  }
}

async function onMainThread(src: string, baseHex: string, targetHex: string): Promise<Blob | null> {
  const img = await loadImage(src);
  const scale = Math.min(1, MAX_WIDTH / img.naturalWidth);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  const mask = buildMask(data, w, h, hexToRgb(baseHex));
  if (!mask) return null;
  ctx.putImageData(new ImageData(paint(data, mask, hexToRgb(targetHex)), w, h), 0, 0);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
}

/**
 * Resolves to a blob URL of `src` with the garment repainted from `baseHex` to `targetHex`,
 * or null when no garment of the base colour can be found in the photo.
 */
export function recolorGarment(src: string, baseHex: string, targetHex: string): Promise<string | null> {
  const key = `${src}|${baseHex}|${targetHex}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const w = getWorker();
  const blob = (w ? viaWorker(w, src, baseHex, targetHex) : onMainThread(src, baseHex, targetHex)).catch(
    () => null
  );
  const result = blob.then((b) => (b ? URL.createObjectURL(b) : null));
  cache.set(key, result);
  return result;
}
