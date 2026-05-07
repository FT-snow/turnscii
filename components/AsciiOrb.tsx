"use client";

import { useEffect, useRef } from "react";
import { animate, createTimeline, stagger } from "animejs";

export default function AsciiOrb() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const root = ref.current;
    const dots = root.querySelectorAll("[data-orb-dot]");

    const timeline = createTimeline({
      loop: true,
      defaults: { ease: "inOutSine" },
    });

    timeline
      .add(dots, {
        opacity: [0.2, 1],
        scale: [0.8, 1.2],
        delay: stagger(40, { from: "center" }),
        duration: 1200,
      })
      .add(
        dots,
        {
          opacity: [1, 0.3],
          scale: [1.2, 0.9],
          delay: (_el: Element, index: number) => index * 30,
          duration: 1000,
        },
        "-=600"
      );

    animate(root, {
      rotate: [0, 3],
      duration: 4000,
      direction: "alternate",
      loop: true,
      ease: "inOutQuad",
    });

    return () => {
      timeline.pause();
      timeline.seek(0);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative grid h-48 w-48 grid-cols-6 grid-rows-6 gap-1 rounded-full border border-[var(--line)] bg-[var(--panel-strong)] p-4"
    >
      {Array.from({ length: 36 }).map((_, index) => (
        <div
          key={`orb-dot-${index}`}
          data-orb-dot
          className="rounded-full bg-[var(--text-1)]"
        />
      ))}
      <div className="absolute inset-0 rounded-full border border-[var(--line)]" />
    </div>
  );
}
