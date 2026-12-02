import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

/** Five decorative stars; the rating itself must be stated in text nearby. */
export default function Stars({ className = "", gap = 2 }: { className?: string; gap?: number }) {
  return (
    <span className={`inline-flex ${className}`} style={{ gap }} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <FontAwesomeIcon key={i} icon={faStar} />
      ))}
    </span>
  );
}
