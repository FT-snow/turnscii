"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { formatFileSize } from "@/lib/utils";

type UploadPanelProps = {
  fileName: string | null;
  fileSize: number | null;
  onFile: (file: File) => void;
};

export default function UploadPanel({ fileName, fileSize, onFile }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragging(false);
      const file = event.dataTransfer.files?.[0];
      if (file) onFile(file);
    },
    [onFile]
  );

  const handlePaste = useCallback(
    (event: React.ClipboardEvent<HTMLDivElement>) => {
      const file = event.clipboardData.files?.[0];
      if (file) onFile(file);
    },
    [onFile]
  );

  return (
    <div
      className="panel rounded-xl p-6 space-y-3"
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onPaste={handlePaste}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          inputRef.current?.click();
        }
      }}
    >
      <div
        className={`rounded-lg border border-dashed p-4 transition ${
          isDragging ? "border-[var(--accent)] bg-[var(--panel-strong)]" : "border-[var(--line)]"
        }`}
      >
        <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Upload</p>
        <button
          onClick={() => inputRef.current?.click()}
          className="rounded-md border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--text-1)] hover:border-[var(--accent)]"
        >
          Browse
        </button>
      </div>

      <motion.div
        className="flex flex-col gap-2"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-sm text-[var(--text-1)]">
          Drag and drop, paste from clipboard, or click to browse.
        </p>
        <p className="text-xs text-[var(--text-2)]">PNG, JPG, WEBP supported.</p>
        <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">
          Step 1: Upload image
        </p>
      </motion.div>
      </div>

      {fileName ? (
        <div className="panel-strong rounded-lg px-3 py-2 text-xs text-[var(--text-1)]">
          <div className="flex items-center justify-between">
            <span>{fileName}</span>
            <span>{fileSize ? formatFileSize(fileSize) : null}</span>
          </div>
        </div>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
        }}
      />
    </div>
  );
}
