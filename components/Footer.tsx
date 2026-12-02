import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { faTiktok, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { business, links } from "@/lib/site";
import { footerServiceSlugs, getService, type ServiceItem } from "@/lib/services";
import Container from "./Container";

const footerServices = footerServiceSlugs.map(getService).filter((s): s is ServiceItem => !!s);

const contactLinks = [
  { href: links.tel, icon: faPhone, label: `اتصل بنا ${business.phoneDisplay}` },
  { href: links.whatsapp, icon: faWhatsapp, label: "راسلنا على واتساب" },
  { href: links.tiktok, icon: faTiktok, label: "حسابنا على تيك توك", external: true },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="on-dark bg-green-900 py-10 text-[15px] text-text-on-dark"
    >
      <Container className="flex flex-wrap justify-between gap-7 lg:grid lg:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1fr)_auto] lg:gap-8">
      <div className="flex max-w-[340px] flex-col gap-2">
        <span className="text-xl font-extrabold text-white">{business.name}</span>
        <span>نقل ملكية وتأمين سيارات، داخل معرض بركات الحوت لتجارة السيارات.</span>
      </div>

      <nav aria-labelledby="footer-services" className="flex flex-col gap-1">
        <span id="footer-services" className="text-base font-bold text-white">
          خدماتنا
        </span>
        <ul className="grid grid-cols-2 gap-x-6">
          {footerServices.map((s) => (
            <li key={s.slug}>
              <a
                href={`/services/${s.slug}`}
                className="inline-flex min-h-[44px] items-center text-text-on-dark no-underline hover:text-white"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <address className="flex flex-col gap-3 not-italic">
        <a
          href={links.maps}
          className="flex min-h-[44px] items-start gap-2.5 text-text-on-dark no-underline hover:text-white"
        >
          <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" className="mt-1 text-mint" />
          {business.address}
        </a>
        <span className="flex items-start gap-2.5">
          <FontAwesomeIcon icon={faClock} aria-hidden="true" className="mt-1 text-mint" />
          <span>
            السبت–الخميس: ١٠ص–١م و ٤–٩م
            <br />
            الجمعة: ٤–٩م
          </span>
        </span>
      </address>

      <div className="flex flex-col gap-3">
        <span id="footer-contact" className="text-base font-bold text-white">
          معلومات التواصل
        </span>
        {/* Icon-only buttons, aligned right (RTL start), 12px apart. */}
        <ul aria-labelledby="footer-contact" className="m-0 flex list-none items-center gap-3 p-0">
          {contactLinks.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                aria-label={c.label}
                {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-mint bg-transparent text-[18px] text-mint no-underline transition-colors duration-150 hover:bg-mint hover:text-green-900"
              >
                <FontAwesomeIcon icon={c.icon} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      </Container>
    </footer>
  );
}
