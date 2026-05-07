"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { AsciiOutput, StudioSettings } from "@/lib/types";
import { CHARSETS } from "@/lib/ascii/charsets";

const demoSettings: StudioSettings = {
  mode: "classic",
  resolution: 120,
  density: 1.1,
  brightness: 0,
  contrast: 1.2,
  invert: false,
  edge: 0.4,
  charset: CHARSETS.classic,
  terminalMode: false,
  previewMode: "wipe",
  zoom: 1,
  showCode: false,
};

export default function AsciiDemo() {
  const workerRef = useRef<Worker | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [output, setOutput] = useState<AsciiOutput | null>(null);
  const [sourceUrl] = useState("https://picsum.photos/seed/turnscii/900/600");

  useEffect(() => {
    workerRef.current = new Worker(
      new URL("../workers/ascii.worker.ts", import.meta.url),
      { type: "module" }
    );
    workerRef.current.onmessage = (event) => {
      setOutput(event.data as AsciiOutput);
    };
    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  useEffect(() => {
    const render = async () => {
      if (!workerRef.current) return;
      const img = new Image();
      img.crossOrigin = "anonymous";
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
      workerRef.current.postMessage({ imageData, settings: demoSettings });
    };
    render();
  }, [sourceUrl]);

  const content = useMemo(() => {
    if (!output) return "Rendering preview...";
    return output.text;
  }, [output]);

  return (
    <div className="panel rounded-xl p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Live Demo</p>
      <div className="mt-4 max-h-72 overflow-hidden">
        <pre className="ascii-text text-[8px] text-[var(--text-1)]">{content}</pre>
      </div>
    </div>
  );
}
