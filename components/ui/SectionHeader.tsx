type Props = {
  index: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ index, title, subtitle }: Props) {
  return (
    <div className="mb-10">
      <span className="font-mono text-[var(--accent)] text-xs tracking-[0.2em] uppercase">
        {index}
      </span>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--text-primary)] mt-1">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-[var(--text-secondary)] text-sm max-w-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
