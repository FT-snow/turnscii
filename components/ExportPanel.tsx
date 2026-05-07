"use client";

import type { AsciiOutput, RenderMode } from "@/lib/types";
import { downloadBlob, downloadText } from "@/lib/utils";
import { motion } from "framer-motion";

type ExportPanelProps = {
  output: AsciiOutput | null;
  sourceUrl: string | null;
  mode: RenderMode;
};

export default function ExportPanel({ output, sourceUrl, mode }: ExportPanelProps) {
  const handleText = () => {
    if (!output) return;
    downloadText("turnscii.txt", output.text);
  };

  const handleHtml = () => {
    if (!output) return;
    const body =
      mode === "color" || mode === "matrix" || mode === "hybrid"
        ? output.html
        : output.text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    const html = `<!doctype html><html><head><meta charset=\"utf-8\" /><style>body{background:#050505;color:#f2f2f2;font-family:monospace;white-space:pre;line-height:1.05;}</style></head><body>${body}</body></html>`;
    downloadText("turnscii.html", html);
  };

  const handlePng = async () => {
    if (!output) return;
    const canvas = document.createElement("canvas");
    const scale = 8;
    canvas.width = output.width * scale;
    canvas.height = output.height * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${scale}px 'Geist Mono', monospace`;
    ctx.textBaseline = "top";
    const useColor = mode === "color" || mode === "matrix" || mode === "hybrid";

    output.cells.forEach((cell, index) => {
      const x = (index % output.width) * scale;
      const y = Math.floor(index / output.width) * scale;
      let r = cell.r;
      let g = cell.g;
      let b = cell.b;
      if (mode === "matrix") {
        r = Math.floor(r * 0.4);
        g = Math.floor(g * 1.1);
        b = Math.floor(b * 0.4);
      }
      if (!useColor) {
        const luma = Math.round(r * 0.2126 + g * 0.7152 + b * 0.0722);
        r = luma;
        g = luma;
        b = luma;
      }
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillText(cell.char, x, y);
    });

    canvas.toBlob((blob) => {
      if (blob) downloadBlob("turnscii.png", blob);
    });
  };

  const handleSvg = () => {
    if (!output) return;
    if (mode === "color" || mode === "matrix" || mode === "hybrid") {
      return;
    }
    const size = 12;
    const width = output.width * size;
    const height = output.height * size;
    const rows = output.text.split("\n");
    const svg = `<?xml version=\"1.0\" encoding=\"UTF-8\"?>
<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"${width}\" height=\"${height}\" viewBox=\"0 0 ${width} ${height}\" fill=\"#f2f2f2\" font-family=\"monospace\" font-size=\"${size}\" xml:space=\"preserve\">
<rect width=\"100%\" height=\"100%\" fill=\"#050505\" />
${rows
  .map((row, index) => {
    const safeRow = row
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return `<text x=\"0\" y=\"${(index + 1) * size}\">${safeRow}</text>`;
  })
  .join("\n")}
</svg>`;
    downloadText("turnscii.svg", svg);
  };

  return (
    <div className="panel rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Export</p>
        <p className="text-xs text-[var(--text-2)]">Raw or rendered output</p>
      </div>

      <div className="panel-strong rounded-lg p-3 text-[10px] uppercase tracking-[0.2em] text-[var(--text-2)]">
        Step 3: Choose format and download
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button label="TXT" onClick={handleText} disabled={!output} />
        <Button label="HTML" onClick={handleHtml} disabled={!output} />
        <Button label="PNG" onClick={handlePng} disabled={!output} />
        <Button
          label="SVG"
          onClick={handleSvg}
          disabled={!output || mode === "color" || mode === "matrix" || mode === "hybrid"}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px] text-[var(--text-2)]">
        <span>TXT: plain ASCII text</span>
        <span>HTML: color + code view</span>
        <span>PNG: visual render image</span>
        <span>SVG: monochrome modes</span>
      </div>
      {mode === "color" || mode === "matrix" || mode === "hybrid" ? (
        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-2)]">
          SVG disabled in color/matrix/hybrid for visual consistency.
        </p>
      ) : null}
      <div className="text-xs text-[var(--text-2)]">
        GIF export and video capture are queued for the next build.
      </div>
      {sourceUrl ? (
        <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">
          Source loaded
        </div>
      ) : null}
    </div>
  );
}

function Button({
  label,
  onClick,
  disabled,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      disabled={disabled}
      className={`rounded-md border px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
        disabled
          ? "border-[var(--line)] text-[var(--text-2)] cursor-not-allowed"
          : "border-[var(--accent)] text-[var(--text-0)]"
      }`}
    >
      {label}
    </motion.button>
  );
}
