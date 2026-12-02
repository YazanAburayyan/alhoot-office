import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import RequestServiceButton from "./RequestServiceButton";

type Props = {
  icon: IconDefinition;
  title: string;
  description: string;
  slug: string;
};

/**
 * Large "most requested" card for the top of /services. Same hover/focus effect as ServiceCard
 * (.service-card in globals.css); buttons sit at the bottom, aligned to the left.
 */
export default function FeaturedServiceCard({ icon, title, description, slug }: Props) {
  return (
    <article className="service-card flex h-full w-full flex-col rounded-2xl border border-[#CFE3D6] bg-[#E8F3EC] p-8 text-right text-ink">
      <span className="self-start rounded-full bg-green-900 px-3 py-1 text-sm font-semibold text-white">الأكثر طلباً</span>
      <span
        aria-hidden="true"
        className="service-card-icon mt-5 flex h-[72px] w-[72px] items-center justify-center self-start rounded-full bg-[#D3EADB] text-[30px] text-green-700"
      >
        <FontAwesomeIcon icon={icon} />
      </span>
      <h2 className="m-0 mt-4 text-2xl font-bold leading-[1.4]">{title}</h2>
      <p className="m-0 mt-2.5 text-base leading-relaxed text-muted">{description}</p>
      {/* justify-end = left side in RTL. First in DOM sits on the right of the pair. */}
      <div className="mt-auto flex flex-wrap justify-end gap-2 pt-7">
        <RequestServiceButton service={title} variant="featured" />
        <a
          href={`/services/${slug}`}
          className="btn h-11 whitespace-nowrap border border-green-700 bg-white px-6 text-[15px] text-green-700 hover:bg-tint hover:text-green-700"
        >
          التفاصيل
          <span className="sr-only">: {title}</span>
        </a>
      </div>
    </article>
  );
}
