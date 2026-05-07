"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import UploadPanel from "@/components/UploadPanel";
import StudioControls from "@/components/StudioControls";
import StudioPreview from "@/components/StudioPreview";
import ExportPanel from "@/components/ExportPanel";
import type { AsciiOutput, StudioSettings } from "@/lib/types";
import { CHARSETS } from "@/lib/ascii/charsets";
import { PRESETS } from "@/lib/presets";

const defaultSettings: StudioSettings = {
  mode: "classic",
  resolution: 140,
  density: 1.1,
  brightness: 0,
  contrast: 1.1,
  invert: false,
  edge: 0.3,
  charset: CHARSETS.classic,
  terminalMode: false,
  previewMode: "wipe",
  zoom: 1,
  showCode: false,
};

export default function StudioPage() {
  const workerRef = useRef<Worker | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [settings, setSettings] = useState<StudioSettings>(defaultSettings);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<number | null>(null);
  const [output, setOutput] = useState<AsciiOutput | null>(null);
  const [wipe, setWipe] = useState(52);
  const [status, setStatus] = useState("Awaiting input");
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const lastUrlRef = useRef<string | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(
      new URL("../../workers/ascii.worker.ts", import.meta.url),
      { type: "module" }
    );
    workerRef.current.onmessage = (event) => {
      setOutput(event.data as AsciiOutput);
      setStatus("Rendered");
    };
    return () => {
      workerRef.current?.terminate();
      if (lastUrlRef.current) {
        URL.revokeObjectURL(lastUrlRef.current);
      }
    };
  }, []);

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    if (lastUrlRef.current) {
      URL.revokeObjectURL(lastUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    lastUrlRef.current = url;
    setSourceUrl(url);
    setFileName(file.name);
    setFileSize(file.size);
    setStatus("Processing");
  }, []);

  const applyPreset = useCallback((preset: string) => {
    const next = PRESETS[preset];
    if (!next) return;
    setSettings((prev) => ({ ...prev, ...next }));
    setActivePreset(preset);
    setStatus(`Preset: ${preset}`);
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
    setActivePreset(null);
    setStatus("Reset to defaults");
  }, []);

  const renderImage = useCallback(async () => {
    if (!sourceUrl || !workerRef.current) return;
    setStatus("Processing");
    const img = new Image();
    img.src = sourceUrl;
    await img.decode();

    const canvas = canvasRef.current ?? document.createElement("canvas");
    canvasRef.current = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, img.width, img.height);
    workerRef.current.postMessage({ imageData, settings });
  }, [settings, sourceUrl]);

  useEffect(() => {
    renderImage();
  }, [renderImage]);

  const signalText = useMemo(() => {
    if (!output) return "Upload an image to begin.";
    return `Rendered ${output.width}x${output.height} characters.`;
  }, [output]);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="px-6 pb-20 sm:px-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Studio</p>
          <h1 className="text-editorial text-3xl mt-2">ASCII Conversion Workspace</h1>
          <p className="mt-3 text-sm text-[var(--text-1)]">{signalText}</p>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">{status}</p>
        </div>

        <div className="panel rounded-xl p-4 mb-6 grid gap-2 sm:grid-cols-3 text-[10px] uppercase tracking-[0.2em] text-[var(--text-2)]">
          <span>Step 1: Upload your image</span>
          <span>Step 2: Tune controls or use presets</span>
          <span>Step 3: Export as TXT/PNG/SVG/HTML</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <StudioPreview
              sourceUrl={sourceUrl}
              output={output}
              settings={settings}
              wipe={wipe}
              onWipeChange={setWipe}
              onZoomChange={(value) => setSettings((prev) => ({ ...prev, zoom: value }))}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <UploadPanel fileName={fileName} fileSize={fileSize} onFile={loadFile} />
              <ExportPanel output={output} sourceUrl={sourceUrl} mode={settings.mode} />
            </div>
          </div>

          <StudioControls
            settings={settings}
            activePreset={activePreset}
            onApplyPreset={applyPreset}
            onReset={resetSettings}
            onChange={(next) => {
              setActivePreset(null);
              if (next.charset && next.charset.length < 2) {
                return;
              }
              if (next.mode && next.mode === "matrix") {
                setSettings((prev) => ({ ...prev, ...next, charset: CHARSETS.matrix }));
                return;
              }
              if (next.mode && next.mode === "unicode") {
                setSettings((prev) => ({ ...prev, ...next, charset: CHARSETS.blocks }));
                return;
              }
              setSettings((prev) => ({ ...prev, ...next }));
            }}
          />
        </div>

        <motion.div
          className="mt-8 panel rounded-xl p-6 text-xs text-[var(--text-2)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <span className="uppercase tracking-[0.3em]">Preset Hint</span>
            <button
              className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-1)]"
              onClick={() => applyPreset("terminal")}
            >
              Apply Terminal
            </button>
          </div>
          <p className="mt-3 text-[var(--text-1)]">
            Terminal mode adds scanlines and a mono color wash. Use Edge Emphasis between 0.3–0.6
            to preserve silhouettes.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
