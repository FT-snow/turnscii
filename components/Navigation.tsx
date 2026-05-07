import Link from "next/link";

export default function Navigation() {
  return (
    <header className="flex items-center justify-between px-6 py-6 sm:px-10">
      <Link href="/" className="flex items-baseline gap-3">
        <span className="text-lg font-semibold tracking-[0.4em]">TURNSCII</span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">
          Black ASCII Studio
        </span>
      </Link>
      <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.3em] text-[var(--text-1)]">
        <Link href="/studio" className="hover:text-[var(--text-0)]">
          Studio
        </Link>
        <Link href="/explore" className="hover:text-[var(--text-0)]">
          Explore
        </Link>
        <Link href="#features" className="hover:text-[var(--text-0)]">
          Features
        </Link>
      </nav>
    </header>
  );
}
