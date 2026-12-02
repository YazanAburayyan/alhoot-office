import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faPhone } from "@fortawesome/free-solid-svg-icons";
import { business, links, nav } from "@/lib/site";
import { resolveImage } from "@/lib/images";
import MobileMenu from "./MobileMenu";
import Container from "./Container";

export default function Header() {
  const logo = resolveImage("logo");

  return (
    <header className="sticky top-0 z-40 border-b border-divider bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-[14px] sm:py-[18px]">
      <a href="/" className="flex items-center gap-3 no-underline hover:text-ink" aria-label={business.name}>
        <span className="relative flex h-12 w-12 flex-none items-center justify-center overflow-hidden rounded-full bg-green-900 text-xl text-mint">
          {logo ? (
            <Image src={logo} alt="" fill sizes="48px" className="object-cover" priority />
          ) : (
            <FontAwesomeIcon icon={faCar} aria-hidden="true" />
          )}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[19px] font-extrabold sm:text-[21px]">{business.name}</span>
          <span className="text-[13px] text-muted-2">{business.tagline}</span>
        </span>
      </a>

      <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
        <ul className="flex gap-7 text-[15px] font-medium">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="inline-flex min-h-[44px] items-center no-underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        {/* Phone: 36px green circle + «اتصل بنا» on one line (circle only under 768px). No button background.
            The link itself keeps a 44 × 44px tap area (min size + 4px padding), not the circle.
            The number isn't shown, but the aria-label still reads it out. */}
        <a
          href={links.tel}
          aria-label={`اتصل بنا على ${business.phoneDisplay}`}
          className="group inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 p-1 no-underline"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#E8F3EC] text-[14px] text-green-700 transition-colors duration-150 group-hover:bg-green-700 group-hover:text-white"
          >
            <FontAwesomeIcon icon={faPhone} />
          </span>
          <span
            aria-hidden="true"
            className="hidden text-sm font-semibold text-ink transition-colors duration-150 group-hover:text-green-700 md:inline"
          >
            اتصل بنا
          </span>
        </a>
        <MobileMenu />
      </div>
      </Container>
    </header>
  );
}
