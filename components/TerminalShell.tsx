"use client";

import { useEffect, useRef } from "react";
import { animate, createTimeline } from "animejs";

type TerminalShellProps = {
  children: React.ReactNode;
  status?: string;
};

export default function TerminalShell({ children, status }: TerminalShellProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const root = rootRef.current;
    const cursor = root.querySelector("[data-terminal-cursor]");
    if (!cursor) return;

    const tl = createTimeline({ loop: true, defaults: { ease: "linear" } });
    tl.add(cursor, { opacity: [0, 1], duration: 600 })
      .add(cursor, { opacity: [1, 0], duration: 600 })
      .play();

    animate(root, {
      opacity: [0.7, 1],
      duration: 800,
      ease: "outQuad",
    });

    return () => {
      tl.pause();
      tl.seek(0);
    };
  }, []);

  return (
    <div ref={rootRef} className="panel-strong rounded-xl p-6 scanlines">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">
        <span>TURNSCII TERMINAL</span>
        <span>{status ?? "READY"}</span>
      </div>
      <div className="mt-4 ascii-text text-[10px] text-[var(--text-0)]">
        {children}
        <span data-terminal-cursor className="inline-block w-2">
          |
        </span>
      </div>
    </div>
  );
}
