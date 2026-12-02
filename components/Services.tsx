import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { services } from "@/lib/site";
import Container from "./Container";
import ServiceCard, { ServiceGrid } from "./ServiceCard";

/** Homepage service cards: same ServiceCard and grid as /services, with the homepage's own 4 titles/descriptions. */
export default function Services({ totalServices }: { totalServices: number }) {
  return (
    <section id="services" className="pb-6 pt-8 sm:pt-12">
      <Container>
        <h2 className="sr-only">الخدمات</h2>
        <ServiceGrid>
          {services.map((s) => (
            <li key={s.slug} className="flex">
              <ServiceCard icon={s.icon} title={s.title} description={s.text} slug={s.slug} />
            </li>
          ))}
        </ServiceGrid>
        <div className="mt-6 flex justify-center">
          <a href="/services" className="btn btn-light min-h-[48px] gap-2 px-6 text-base">
            كل الخدمات ({totalServices})
            <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" className="text-[13px]" />
          </a>
        </div>
      </Container>
    </section>
  );
}
