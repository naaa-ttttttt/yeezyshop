import Image from "next/image";
import { IMAGES } from "@/lib/images";

type ImagePlaceholderProps = {
  label: string;
  className?: string;
  src?: string;
  eager?: boolean;
};

export default function ImagePlaceholder({
  label,
  className = "",
  src,
  eager = false,
}: ImagePlaceholderProps) {
  if (src) {
    // the side-on nike shot must not be cropped
    const fit = src === IMAGES.nike ? "bg-white object-contain" : "object-cover";
    return (
      <Image
        src={src}
        alt={label}
        width={1200}
        height={1200}
        loading={eager ? "eager" : "lazy"}
        className={`${fit} ${className}`}
      />
    );
  }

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
