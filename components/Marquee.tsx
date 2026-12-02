import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ticker } from "@/lib/site";

export default function Marquee() {
  // Content is rendered twice and the track moves by exactly 50%, so the loop is seamless.
  // Each item carries its own trailing spacing (instead of flex gap) to keep both halves equal.
  const items = [...ticker, ...ticker];

  return (
    <div className="marquee overflow-hidden bg-green-900 py-[18px] text-white">
      <ul className="sr-only">
        {ticker.map((t) => (
          <li key={t.label}>{t.label}</li>
        ))}
      </ul>
      <div className="marquee-track flex w-max text-base font-bold sm:text-lg" aria-hidden="true">
        {items.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-3 whitespace-nowrap pe-12">
            <FontAwesomeIcon icon={t.icon} className="text-xl text-mint" />
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}
