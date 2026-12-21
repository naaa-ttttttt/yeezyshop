type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

// Stand-in until the real photo exists. Swap it for <Image> later.
export default function ImagePlaceholder({
  label,
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`grid place-items-center bg-linear-to-br from-surface-high to-surface-mid ${className}`}
    >
      <span className="px-gutter-md text-center font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant">
        {label}
      </span>
    </div>
  );
}
