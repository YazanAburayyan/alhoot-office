import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-regular-svg-icons";

type Props = {
  /** Real image path; when omitted a placeholder is rendered. */
  src?: string;
  alt: string;
  /** Text shown inside the placeholder. */
  label?: string;
  dark?: boolean;
  iconSize?: number;
  sizes?: string;
  priority?: boolean;
  /** Must give the box a fixed aspect ratio (e.g. `aspect-[3/2]`) so every screen shows the same crop. */
  className?: string;
  /** Extra inline styles for the box, e.g. an aspect-ratio taken from the file itself. */
  style?: React.CSSProperties;
  /** "cover" (default) fills the box and crops; "contain" shows the whole image inside the box. */
  fit?: "cover" | "contain";
};

/*
 * The photo is stretched to 100% × 100% of the box with object-fit: cover and
 * object-position: center. Because each slot has one fixed aspect ratio at every
 * screen width, the visible crop is identical on all devices.
 */
export default function ImageSlot({
  src,
  alt,
  label = "صورة",
  dark = false,
  iconSize = 30,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
  style,
  fit = "cover",
}: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={style}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={90}
          className={`h-full w-full max-w-none object-center p-0 ${fit === "contain" ? "object-contain" : "object-cover"}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      style={style}
      className={`flex flex-col items-center justify-center gap-2 text-sm ${
        dark ? "bg-placeholder-dark text-text-on-dark" : "bg-placeholder text-muted-2"
      } ${className}`}
    >
      <FontAwesomeIcon icon={faImage} aria-hidden="true" style={{ fontSize: iconSize }} />
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
