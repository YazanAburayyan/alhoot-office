import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { links, prices } from "@/lib/site";
import { resolveImage } from "@/lib/images";
import Container from "./Container";
import ImageSlot from "./ImageSlot";

export default function Prices() {
  return (
    <section id="prices" className="py-8">
      {/* Stacked below lg; side by side from lg. The photo's height comes from its 4:5 ratio, not from the table. */}
      <Container className="flex flex-col gap-6 sm:gap-10 lg:flex-row">
      <div className="flex min-w-0 flex-col gap-3 lg:flex-[1_1_280px] lg:self-start">
        <h2 className="m-0 text-[28px] font-bold sm:text-[32px]">الأسعار</h2>
        <p className="m-0 text-base leading-[1.9] text-muted">
          سعر التأمين يختلف حسب السيارة وعمر السائق، ونعطيك أكثر من عرض تختار منها قبل ما نبدأ. الرسوم
          الحكومية حسب نوع المعاملة.
        </p>
        <ImageSlot
          src={resolveImage("prices-v3")}
          alt="رسم توضيحي لرجل بالزي السعودي يشير إلى سيارة بيضاء، وحولهما أيقونات درع وعملات وساعة ومستند."
          // Box: 360px from 1280px, ~29vw at 1024–1279px, 420px cap, else full width minus gutters.
          // The file is ~4:5 (1856×2304), so object-fit: cover draws it at the box width; sizes = box width.
          sizes="(min-width: 1280px) 360px, (min-width: 1024px) 29vw, (min-width: 468px) 420px, calc(100vw - 48px)"
          // 4:5 at every width: the column width sets the height on desktop; capped at 420px and centred on mobile.
          className="mx-auto mt-1 aspect-[4/5] w-full max-w-[420px] rounded-2xl lg:mx-0 lg:max-w-none"
        />
      </div>
      <div className="min-w-0 overflow-hidden rounded-[18px] border border-border lg:flex-[2_1_600px]">
        <ul>
          {prices.map((r) => (
            <li
              key={r.name}
              className="row-hover flex items-center gap-x-4 gap-y-2 border-b border-divider px-4 py-4 sm:gap-x-6 sm:px-6"
            >
              <FontAwesomeIcon
                icon={r.icon}
                aria-hidden="true"
                className="w-[22px] flex-none text-center text-lg text-green-700"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <strong className="text-base font-bold sm:text-[17px]">{r.name}</strong>
                <span className="text-sm text-muted-2">{r.note}</span>
              </div>
              <strong className="flex-none text-left text-base font-extrabold sm:min-w-[110px] sm:text-lg">
                {r.price}
              </strong>
            </li>
          ))}
        </ul>
        <a
          href={links.whatsapp}
          className="flex min-h-[44px] items-center gap-2 bg-tint px-4 py-4 text-[15px] font-semibold no-underline sm:px-6"
        >
          <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-lg" />
          خدمة مش موجودة بالقائمة؟ اسألنا على واتساب
        </a>
      </div>
      </Container>
    </section>
  );
}
