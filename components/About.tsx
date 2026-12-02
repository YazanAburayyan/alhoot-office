import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiamondTurnRight } from "@fortawesome/free-solid-svg-icons";
import { business, links } from "@/lib/site";
import Container from "./Container";
import Stars from "./Stars";

const MAP_EMBED = "https://maps.google.com/maps?q=24.8304852,46.8317706&hl=ar&z=16&output=embed";

export default function About() {
  return (
    <section className="py-6">
      <Container className="flex flex-wrap items-center gap-8 sm:gap-10">
      <div className="flex min-w-0 flex-[1.2_1_480px] flex-col overflow-hidden rounded-[18px] sm:min-h-[260px] sm:flex-row">
        <div className="on-dark flex flex-col justify-center gap-1.5 bg-green-900 p-5 text-white sm:flex-[0_0_42%] sm:p-7">
          <span className="text-[44px] font-extrabold leading-none sm:text-[52px]">{business.rating.value}</span>
          <Stars className="text-[15px] text-mint" gap={3} />
          <span className="mt-1.5 text-[15px] text-text-on-dark">{business.rating.countAr} تقييم على قوقل</span>
        </div>
        {/* Keyless Google Maps embed. 280px tall when stacked on phones; fills the card's height (min 260px) from sm up. */}
        <div className="relative h-[280px] min-w-0 bg-placeholder sm:h-auto sm:min-h-[260px] sm:flex-auto">
          <iframe
            src={MAP_EMBED}
            title="موقع معرض بركات الحوت على خريطة قوقل"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
        <h2 className="m-0 text-[26px] font-bold leading-[1.4] sm:text-[34px]">
          مكتبنا داخل معرض بركات الحوت في معارض القادسية
        </h2>
        <p className="m-0 text-base leading-[1.9] text-muted">
          اشتريت سيارة من المعارض؟ تقدر تنقل ملكيتها وتطلع تأمينها في نفس المكان. وإذا كنت برا الرياض،
          ابعت الأوراق على واتساب ونكمّل عنك.
        </p>
        <a
          href={links.directions}
          target="_blank"
          rel="noopener"
          className="btn btn-dark min-h-[48px] gap-2.5 self-start px-[26px] text-base"
        >
          <FontAwesomeIcon icon={faDiamondTurnRight} aria-hidden="true" className="text-lg" />
          احصل على الاتجاهات
        </a>
      </div>
      </Container>
    </section>
  );
}
