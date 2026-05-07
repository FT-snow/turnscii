import Navigation from "@/components/Navigation";

const entries = [
  {
    title: "Terminal Bloom",
    author: "studio@turnscii",
    mode: "Classic",
    density: "1.2",
  },
  {
    title: "Neon Linework",
    author: "render@turnscii",
    mode: "Color",
    density: "1.1",
  },
  {
    title: "Blockscape",
    author: "grid@turnscii",
    mode: "Unicode",
    density: "1.0",
  },
  {
    title: "Matrix Drift",
    author: "matrix@turnscii",
    mode: "Matrix",
    density: "1.15",
  },
  {
    title: "Hybrid Pixel",
    author: "hybrid@turnscii",
    mode: "Hybrid",
    density: "1.3",
  },
  {
    title: "Minimal Frame",
    author: "minimal@turnscii",
    mode: "Classic",
    density: "0.9",
  },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="px-6 pb-20 sm:px-10">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">Explore</p>
          <h1 className="text-editorial text-3xl mt-2">Community Gallery</h1>
          <p className="mt-3 text-sm text-[var(--text-1)]">
            Curated ASCII outputs in a black minimalist archive.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <div key={entry.title} className="panel rounded-xl p-5 space-y-4">
              <div className="h-40 rounded-lg bg-[var(--panel-strong)] border border-[var(--line)]" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-2)]">{entry.mode}</p>
                <h3 className="mt-2 text-sm text-[var(--text-0)]">{entry.title}</h3>
                <p className="mt-2 text-xs text-[var(--text-2)]">{entry.author}</p>
              </div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">
                <span>Density</span>
                <span>{entry.density}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
