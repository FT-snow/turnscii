import type { AsciiCell, AsciiOutput, RenderMode, StudioSettings } from "@/lib/types";
import { clamp } from "@/lib/utils";

const LUMA = { r: 0.2126, g: 0.7152, b: 0.0722 };

function luminance(r: number, g: number, b: number) {
  return r * LUMA.r + g * LUMA.g + b * LUMA.b;
}

function applyContrast(value: number, contrast: number) {
  const v = value / 255;
  const c = contrast;
  const adjusted = clamp((v - 0.5) * c + 0.5, 0, 1);
  return adjusted * 255;
}

function edgeStrength(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  x: number,
  y: number
) {
  const idx = (y * width + x) * 4;
  const idxR = (y * width + Math.min(width - 1, x + 1)) * 4;
  const idxB = (Math.min(height - 1, y + 1) * width + x) * 4;

  const v = luminance(data[idx], data[idx + 1], data[idx + 2]);
  const vr = luminance(data[idxR], data[idxR + 1], data[idxR + 2]);
  const vb = luminance(data[idxB], data[idxB + 1], data[idxB + 2]);

  return Math.abs(v - vr) + Math.abs(v - vb);
}

export function convertToAscii(
  imageData: ImageData,
  settings: StudioSettings
): AsciiOutput {
  const { data, width, height } = imageData;
  const targetWidth = Math.max(24, Math.floor(settings.resolution * settings.density));
  const aspect = height / width;
  const targetHeight = Math.max(12, Math.floor(targetWidth * aspect * 0.55));

  const sampleW = width / targetWidth;
  const sampleH = height / targetHeight;

  const charset = settings.charset;
  const chars = Array.from(charset);
  const charCount = Math.max(2, chars.length);

  const cells: AsciiCell[] = new Array(targetWidth * targetHeight);
  const lines: string[] = [];
  const htmlLines: string[] = [];

  for (let y = 0; y < targetHeight; y += 1) {
    let line = "";
    let html = "";
    for (let x = 0; x < targetWidth; x += 1) {
      const px = Math.floor(x * sampleW);
      const py = Math.floor(y * sampleH);
      const idx = (py * width + px) * 4;

      let r = data[idx];
      let g = data[idx + 1];
      let b = data[idx + 2];

      let luma = luminance(r, g, b);
      luma = applyContrast(luma + settings.brightness * 255, settings.contrast);

      if (settings.edge > 0) {
        const edge = edgeStrength(data, width, height, px, py);
        luma = clamp(luma + edge * settings.edge, 0, 255);
      }

      if (settings.invert) {
        luma = 255 - luma;
      }

      const normalized = clamp(luma / 255, 0, 1);
      const charIndex = Math.floor((1 - normalized) * (charCount - 1));

      let char = chars[charIndex] ?? " ";

      if (settings.mode === "unicode") {
        char = chars[charIndex] ?? " ";
      }

      if (settings.mode === "matrix") {
        const roll = (normalized * 0.6 + Math.random() * 0.4) % 1;
        const matrixIndex = Math.floor(roll * (charCount - 1));
        char = chars[matrixIndex] ?? "0";
      }

      if (settings.mode === "hybrid") {
        const marker = normalized > 0.75 ? "█" : chars[charIndex] ?? " ";
        char = marker;
      }

      const cellIndex = y * targetWidth + x;
      cells[cellIndex] = { char, r, g, b };
      line += char;

      if (settings.mode === "color" || settings.mode === "matrix" || settings.mode === "hybrid") {
        const color = settings.mode === "matrix" ? `rgb(${Math.floor(r * 0.4)}, ${Math.floor(g * 1.1)}, ${Math.floor(b * 0.4)})` : `rgb(${r}, ${g}, ${b})`;
        html += `<span style=\"color:${color}\">${char}</span>`;
      } else {
        html += char;
      }
    }
    lines.push(line);
    htmlLines.push(html);
  }

  return {
    text: lines.join("\n"),
    html: htmlLines.join("\n"),
    width: targetWidth,
    height: targetHeight,
    cells,
  };
}
