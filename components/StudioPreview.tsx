"use client";

import { motion } from "framer-motion";
import type { AsciiOutput, StudioSettings } from "@/lib/types";

type StudioPreviewProps = {
  sourceUrl: string | null;
  output: AsciiOutput | null;
  settings: StudioSettings;
  wipe: number;
  onWipeChange: (value: number) => void;
  onZoomChange: (value: number) => void;
};

export default function StudioPreview({
  sourceUrl,
  output,
  settings,
  wipe,
  onWipeChange,
  onZoomChange,
}: StudioPreviewProps) {
  return (
    <div className="panel-strong rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Preview</p>
          <p className="text-sm text-[var(--text-1)]">
            Drag for before/after. Zoom with slider.
          </p>
          {output ? (
            <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">
              {output.width} x {output.height} chars
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">Zoom</span>
          <input
            type="range"
            min={0.6}
            max={2.5}
            step={0.1}
            value={settings.zoom}
            onChange={(event) => onZoomChange(Number(event.target.value))}
            className="w-28 accent-[var(--accent)]"
          />
          <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-2)]">
            {settings.zoom.toFixed(1)}x
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg-1)]">
        {sourceUrl ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <div className="absolute left-3 top-3 z-10 rounded border border-[var(--line)] bg-[var(--panel)] px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-[var(--text-2)]">
              Original
            </div>
            <div
              className="absolute inset-0"
              style={{
                transform: `scale(${settings.zoom})`,
                transformOrigin: "center",
              }}
            >
              <img
                src={sourceUrl}
                alt="Original upload"
                className="h-full w-full object-cover opacity-80"
              />
            </div>

            {output ? (
              <motion.div
                className="absolute inset-0"
                style={{
                  transform: `scale(${settings.zoom})`,
                  transformOrigin: "center",
                  clipPath:
                    settings.previewMode === "split"
                      ? "inset(0 0 0 50%)"
                      : `inset(0 ${100 - wipe}% 0 0)`,
                }}
              >
                <div
                  className={`absolute inset-0 flex items-center justify-center px-6 py-6 text-[6px] sm:text-[7px] md:text-[8px] leading-[1.1] ${
                    settings.terminalMode ? "scanlines" : ""
                  }`}
                >
                  <div className="absolute right-3 top-3 z-10 rounded border border-[var(--line)] bg-[var(--panel)] px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-[var(--text-2)]">
                    ASCII
                  </div>
                  {settings.mode === "color" || settings.mode === "matrix" || settings.mode === "hybrid" ? (
                    <pre
                      className="ascii-text text-[var(--text-0)]"
                      style={{
                        color: settings.mode === "matrix" ? "var(--matrix)" : "var(--text-0)",
                      }}
                      dangerouslySetInnerHTML={{ __html: output.html }}
                    />
                  ) : (
                    <pre
                      className="ascii-text text-[var(--text-0)]"
                      style={{ color: "var(--text-0)" }}
                    >
                      {output.text}
                    </pre>
                  )}
                </div>
              </motion.div>
            ) : null}

            {!output ? (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-xs uppercase tracking-[0.3em] text-[var(--text-1)]">
                Rendering...
              </div>
            ) : null}

            {settings.previewMode === "split" ? (
              <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px bg-[var(--accent)]/60" />
            ) : null}

            {settings.previewMode === "wipe" ? (
              <input
                type="range"
                min={0}
                max={100}
                value={wipe}
                onChange={(event) => onWipeChange(Number(event.target.value))}
                className="absolute inset-x-6 bottom-6 z-10 accent-[var(--accent)]"
              />
            ) : null}
          </div>
        ) : (
          <div className="flex h-64 items-center justify-center text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">
            Upload an image to begin
          </div>
        )}
      </div>

      {settings.showCode && output ? (
        <div className="panel rounded-lg p-4 max-h-56 overflow-auto">
          <pre className="ascii-text text-[10px] text-[var(--text-1)]">
            {output.text}
          </pre>
        </div>
      ) : null}
    </div>
  );
}
