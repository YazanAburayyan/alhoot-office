import "server-only";
import fs from "node:fs";
import path from "node:path";

export type ImageName = "hero-v2" | "prices-v3" | "banner-refund-v2" | "banner-insurance-v2" | "faq" | "services-hero-v3" | "logo";

const EXTENSIONS = ["webp", "avif", "jpg", "jpeg", "png", "svg"];

function findFile(name: ImageName): { file: string; url: string } | undefined {
  for (const ext of EXTENSIONS) {
    const file = path.join(process.cwd(), "public", "images", `${name}.${ext}`);
    if (fs.existsSync(file)) return { file, url: `/images/${name}.${ext}` };
  }
  return undefined;
}

/**
 * Looks for /public/images/{name}.{webp|avif|jpg|jpeg|png|svg} at build time.
 * Drop a file with one of those names into public/images and it replaces the placeholder.
 */
export function resolveImage(name: ImageName): string | undefined {
  return findFile(name)?.url;
}

/**
 * Like resolveImage, plus the file's real pixel size (read from its header at build time),
 * so a slot can use the image's own aspect ratio and show it uncropped.
 * Width/height are undefined if the format isn't recognised or the file can't be read.
 */
export function resolveImageWithSize(name: ImageName): { src?: string; width?: number; height?: number } {
  const found = findFile(name);
  if (!found) return {};
  // Read at build time (the pages are prerendered). The ignore comment stops Turbopack from tracing
  // the whole project into the server bundle; if the file isn't available at runtime, fall back to no size.
  let size: { width?: number; height?: number } = {};
  try {
    size = readImageSize(fs.readFileSync(/*turbopackIgnore: true*/ found.file));
  } catch {}
  return { src: found.url, ...size };
}

/** Reads width/height from PNG, JPEG or WebP bytes. Checks the content, not the file extension. */
function readImageSize(b: Buffer): { width?: number; height?: number } {
  // PNG: IHDR width/height at bytes 16–23.
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  // JPEG: walk the segments to the first SOFn frame header.
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      const len = b.readUInt16BE(i + 2);
      const isSOF = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isSOF) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      i += 2 + len;
    }
    return {};
  }
  // WebP: RIFF....WEBP, then a VP8 / VP8L / VP8X chunk.
  if (b.length > 30 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
    }
  }
  return {};
}
