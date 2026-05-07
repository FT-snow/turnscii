type ModeBadgeProps = {
  label: string;
};

export default function ModeBadge({ label }: ModeBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--line)] px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-[var(--text-2)]">
      {label}
    </span>
  );
}
