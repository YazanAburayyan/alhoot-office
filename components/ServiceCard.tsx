import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import RequestServiceButton from "./RequestServiceButton";

type Props = {
  icon: IconDefinition;
  title: string;
  description: string;
  slug: string;
  /** h3 on the homepage and under "خدمات أخرى" (they sit under a section h2); h2 on /services. */
  headingLevel?: "h2" | "h3";
};

/**
 * The one service card used on the homepage, /services and "خدمات أخرى".
 * Icon, title (2 lines max), description (3 lines max), then a footer pinned to the bottom
 * with «اطلب الخدمة» (opens the request popup) and «التفاصيل» (links to /services/{slug}).
 * Use inside `ServiceGrid` so every card in a row has the same height.
 */
export default function ServiceCard({ icon, title, description, slug, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  return (
    // Padding 24 / 28 / 32px (mobile / sm / lg). Spacing: icon→title 16px, title→description 10px,
    // description→buttons at least 28px (mt-auto pins the buttons to the bottom so rows line up).
    // Hover / focus-within lift, border and shadow live in globals.css (.service-card).
    <article className="service-card flex h-full w-full flex-col rounded-2xl border border-border bg-white p-6 text-right text-ink sm:p-7 lg:p-8">
      <FontAwesomeIcon icon={icon} aria-hidden="true" className="service-card-icon self-start text-[28px] text-green-700" />
      <Heading className="m-0 mt-4 line-clamp-2 text-xl font-bold leading-[1.4]">{title}</Heading>
      <p className="m-0 mt-2.5 line-clamp-3 text-base leading-relaxed text-muted">{description}</p>
      <div className="mt-auto flex gap-2 pt-7">
        {/* First in DOM = right side in RTL. */}
        <RequestServiceButton service={title} variant="card" />
        <a
          href={`/services/${slug}`}
          className="btn h-11 min-w-0 flex-1 whitespace-nowrap bg-tint px-2 text-[15px] text-ink hover:bg-placeholder hover:text-ink"
        >
          التفاصيل
          <span className="sr-only">: {title}</span>
        </a>
      </div>
    </article>
  );
}

/** Shared grid for service cards: 1 column, 2 from 640px, 3 from 1024px, 4 from 1200px; 20px gap; equal-height rows. */
export function ServiceGrid({ children }: { children: React.ReactNode }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 min-[1200px]:grid-cols-4">
      {children}
    </ul>
  );
}
