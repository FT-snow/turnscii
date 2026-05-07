"use client";

import type { StudioSettings } from "@/lib/types";
import { PRESETS } from "@/lib/presets";
import { motion } from "framer-motion";

type StudioControlsProps = {
  settings: StudioSettings;
  onChange: (next: Partial<StudioSettings>) => void;
  onApplyPreset: (preset: string) => void;
  onReset: () => void;
  activePreset: string | null;
};

const modes = [
  { value: "classic", label: "Classic" },
  { value: "color", label: "Colored" },
  { value: "unicode", label: "Unicode" },
  { value: "matrix", label: "Matrix" },
  { value: "hybrid", label: "Hybrid" },
] as const;

const modeHints: Record<StudioSettings["mode"], string> = {
  classic: "Balanced monochrome output for clean ASCII portraits.",
  color: "Preserves source color per character for rich renders.",
  unicode: "Dense block-style output for sharper structure.",
  matrix: "High-contrast terminal rain style with green bias.",
  hybrid: "Mixes pixel emphasis and characters for stylized frames.",
};

export default function StudioControls({
  settings,
  onChange,
  onApplyPreset,
  onReset,
  activePreset,
}: StudioControlsProps) {
  return (
    <div className="panel-strong rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Controls</p>
          <p className="text-sm text-[var(--text-1)]">Dial the renderer without losing clarity.</p>
        </div>
        <button
          onClick={onReset}
          className="rounded-md border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--text-2)] hover:border-[var(--accent)]"
        >
          Reset
        </button>
      </div>

      <div className="space-y-2">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">Presets</p>
        <div className="flex flex-wrap gap-2">
          {Object.keys(PRESETS).map((key) => (
            <button
              key={key}
              onClick={() => onApplyPreset(key)}
              className={`rounded-md border px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
                activePreset === key
                  ? "border-[var(--accent)] text-[var(--text-0)]"
                  : "border-[var(--line)] text-[var(--text-1)] hover:border-[var(--accent)]"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="panel rounded-lg px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-[var(--text-2)]">
        Step 2: Fine tune the render controls below
      </div>

      <div className="grid gap-4">
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-[var(--text-2)]">
            Mode
          </label>
          <div className="grid grid-cols-2 gap-2">
            {modes.map((mode) => (
              <button
                key={mode.value}
                onClick={() => onChange({ mode: mode.value })}
                className={`rounded-md border px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
                  settings.mode === mode.value
                    ? "border-[var(--accent)] text-[var(--text-0)]"
                    : "border-[var(--line)] text-[var(--text-2)]"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
          <div className="panel rounded-md px-3 py-2 text-xs text-[var(--text-1)]">
            {modeHints[settings.mode]}
          </div>
        </div>

        <RangeControl
          label="Resolution"
          value={settings.resolution}
          min={60}
          max={220}
          onChange={(value) => onChange({ resolution: value })}
        />
        <RangeControl
          label="Density"
          value={settings.density}
          min={0.6}
          max={1.8}
          step={0.05}
          onChange={(value) => onChange({ density: value })}
        />
        <RangeControl
          label="Brightness"
          value={settings.brightness}
          min={-0.4}
          max={0.4}
          step={0.02}
          onChange={(value) => onChange({ brightness: value })}
        />
        <RangeControl
          label="Contrast"
          value={settings.contrast}
          min={0.6}
          max={1.6}
          step={0.02}
          onChange={(value) => onChange({ contrast: value })}
        />
        <RangeControl
          label="Edge Emphasis"
          value={settings.edge}
          min={0}
          max={1}
          step={0.05}
          onChange={(value) => onChange({ edge: value })}
        />

        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-[var(--text-2)]">
            Charset
          </label>
          <textarea
            value={settings.charset}
            onChange={(event) => onChange({ charset: event.target.value })}
            className="panel rounded-md px-3 py-2 text-xs text-[var(--text-1)] focus:outline-none focus:ring-1 focus:ring-[var(--focus)]"
            rows={2}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Toggle
            label="Invert"
            active={settings.invert}
            onClick={() => onChange({ invert: !settings.invert })}
          />
          <Toggle
            label="Terminal Mode"
            active={settings.terminalMode}
            onClick={() => onChange({ terminalMode: !settings.terminalMode })}
          />
          <Toggle
            label="Show Code"
            active={settings.showCode}
            onClick={() => onChange({ showCode: !settings.showCode })}
          />
          <Toggle
            label="Split View"
            active={settings.previewMode === "split"}
            onClick={() =>
              onChange({ previewMode: settings.previewMode === "split" ? "wipe" : "split" })
            }
          />
        </div>
      </div>
    </div>
  );
}

function RangeControl({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[var(--text-2)]">
        <span>{label}</span>
        <span className="text-[10px] text-[var(--text-1)]">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-[var(--accent)]"
      />
    </div>
  );
}

function Toggle({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`rounded-md border px-3 py-2 text-xs uppercase tracking-[0.2em] text-left transition ${
        active
          ? "border-[var(--accent)] text-[var(--text-0)]"
          : "border-[var(--line)] text-[var(--text-2)]"
      }`}
    >
      {label}
    </motion.button>
  );
}
