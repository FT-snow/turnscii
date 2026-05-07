import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import Navigation from "@/components/Navigation";
import TerminalShell from "@/components/TerminalShell";
import AsciiOrb from "@/components/AsciiOrb";
import ModeBadge from "@/components/ModeBadge";
import AsciiDemo from "@/components/AsciiDemo";

const gallery = [
  {
    title: "Archive Frame 07",
    mode: "Classic",
    caption: "Monochrome drift with edge emphasis",
  },
  {
    title: "Chromatic Grid",
    mode: "Color",
    caption: "Palette-preserving ASCII with light blur",
  },
  {
    title: "Matrix Sweep",
    mode: "Matrix",
    caption: "Terminal green with rolling noise",
  },
  {
    title: "Block Study",
    mode: "Unicode",
    caption: "Dense block sampling",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="px-6 pb-24 sm:px-10">
        <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <div className="space-y-8">
            <AnimatedTitle
              label="TURNSCII"
              subtitle="A black minimalist studio for ASCII conversion. Transform images into live-rendered, terminal-grade text art with precise controls and flawless exports."
            />
            <div className="flex flex-wrap gap-3">
              <Link
                href="/studio"
                className="rounded-md bg-[var(--text-0)] px-5 py-3 text-xs uppercase tracking-[0.3em] text-[var(--bg-0)]"
              >
                Launch Studio
              </Link>
              <Link
                href="/explore"
                className="rounded-md border border-[var(--line)] px-5 py-3 text-xs uppercase tracking-[0.3em] text-[var(--text-1)]"
              >
                Explore Gallery
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              <ModeBadge label="Classic" />
              <ModeBadge label="Colored" />
              <ModeBadge label="Unicode" />
              <ModeBadge label="Matrix" />
              <ModeBadge label="Hybrid" />
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs text-[var(--text-2)]">
              <div className="panel rounded-lg p-4">
                <p className="text-[10px] uppercase tracking-[0.3em]">Real-time</p>
                <p className="mt-3 text-[var(--text-1)]">
                  Worker-driven conversion under 100ms for medium frames.
                </p>
              </div>
              <div className="panel rounded-lg p-4">
                <p className="text-[10px] uppercase tracking-[0.3em]">Export</p>
                <p className="mt-3 text-[var(--text-1)]">TXT, PNG, SVG, HTML with precision scale.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-8">
            <AsciiOrb />
            <TerminalShell status="LIVE">
              {`turnscii run --mode terminal --density 1.2
> load input: portrait.png
> edges: +0.4 | contrast: 1.15
> export: png, svg, html
> output: ready`}
            </TerminalShell>
          </div>
        </section>

        <section id="features" className="mt-20 grid gap-6 lg:grid-cols-3">
          <FeatureCard
            title="Smart Mapping"
            copy="Edge weighting preserves outlines. Face-priority mapping keeps eyes and silhouettes intact."
          />
          <FeatureCard
            title="Terminal Mode"
            copy="Scanlines, cursor pulse, and command-line reveals, styled for black-on-black realism."
          />
          <FeatureCard
            title="Code Reveal"
            copy="Switch from visual output to raw ASCII to edit or export directly."
          />
        </section>

        <section className="mt-20">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Examples</p>
              <h2 className="text-editorial text-3xl mt-3">Gallery Preview</h2>
            </div>
            <Link
              href="/explore"
              className="text-xs uppercase tracking-[0.3em] text-[var(--text-1)] hover:text-[var(--text-0)]"
            >
              Visit Explore
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item) => (
              <div key={item.title} className="panel rounded-xl p-5 space-y-4">
                <div className="h-32 rounded-lg bg-[var(--panel-strong)] border border-[var(--line)]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">
                    {item.mode}
                  </p>
                  <h3 className="mt-2 text-sm text-[var(--text-0)]">{item.title}</h3>
                  <p className="mt-2 text-xs text-[var(--text-2)]">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="panel rounded-xl p-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Live Demo</p>
            <h2 className="text-editorial text-2xl">Instant ASCII render</h2>
            <p className="text-sm text-[var(--text-1)]">
              Preview a live render pipeline using the same worker engine that powers the studio.
            </p>
            <Link
              href="/studio"
              className="inline-flex rounded-md border border-[var(--line)] px-4 py-2 text-xs uppercase tracking-[0.3em] text-[var(--text-1)]"
            >
              Try Studio
            </Link>
          </div>
          <AsciiDemo />
        </section>
      </main>
    </div>
  );
}

function FeatureCard({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="panel rounded-xl p-6 space-y-3">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">{title}</p>
      <p className="text-sm text-[var(--text-1)]">{copy}</p>
    </div>
  );
}
