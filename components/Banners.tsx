import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { links } from "@/lib/site";
import { resolveImage } from "@/lib/images";
import ImageSlot from "./ImageSlot";
import Container from "./Container";

export default function Banners() {
  return (
    <section className="py-6">
      <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-[18px]">
      {/* Image side is always a square: below the text on mobile (full width), 40% wide beside it from sm. */}
      <div className="flex flex-col overflow-hidden rounded-[18px] bg-tint sm:flex-row sm:items-center">
        <div className="flex flex-[1_1_58%] flex-col justify-center gap-3.5 p-6 sm:p-7">
          <h3 className="m-0 text-[22px] font-bold leading-[1.45] sm:text-[25px]">
            بعت سيارتك؟
            <br />
            استرجع باقي مبلغ التأمين
          </h3>
          <a href={links.whatsapp} className="btn btn-mint min-h-[44px] gap-2 self-start px-[22px] text-[15px]">
            <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
            اسألنا
          </a>
        </div>
        <ImageSlot
          src={resolveImage("banner-refund-v2")}
          alt="رسم توضيحي لسيارة بيضاء بجانب خطوات استرداد التأمين: بيع السيارة، ثم إلغاء التأمين، ثم استرداد المبلغ المتبقي."
          // Box: 228px from 1280px, ~20vw two per row (898px+), ~40vw one per row, full width when stacked (<640px).
          // object-fit: cover draws the 1.34:1 file 1.34x wider than the square box, so sizes = box width x 1.34.
          sizes="(min-width: 1280px) 306px, (min-width: 898px) 27vw, (min-width: 640px) 54vw, calc((100vw - 48px) * 1.34)"
          className="aspect-square w-full flex-none sm:w-[40%]"
        />
      </div>

      <div className="on-dark flex flex-col overflow-hidden rounded-[18px] bg-green-900 text-white sm:flex-row sm:items-center">
        <div className="flex flex-[1_1_58%] flex-col justify-center gap-3.5 p-6 sm:p-7">
          <h3 className="m-0 text-[22px] font-bold leading-[1.45] sm:text-[25px]">
            تأمين ضد الغير أو شامل،
            <br />
            نجيب لك أكثر من سعر
          </h3>
          <a href={links.whatsapp} className="btn btn-mint min-h-[44px] gap-2 self-start px-[22px] text-[15px]">
            <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
            اطلب سعر التأمين
          </a>
        </div>
        <ImageSlot
          src={resolveImage("banner-insurance-v2")}
          alt="سيارة بيضاء داخل قبة حماية شفافة عليها رمز درع، في شارع بالمدينة."
          dark
          // Box: 228px from 1280px, ~20vw two per row (898px+), ~40vw one per row, full width when stacked (<640px).
          // object-fit: cover draws the 1.34:1 file 1.34x wider than the square box, so sizes = box width x 1.34.
          sizes="(min-width: 1280px) 306px, (min-width: 898px) 27vw, (min-width: 640px) 54vw, calc((100vw - 48px) * 1.34)"
          className="aspect-square w-full flex-none sm:w-[40%]"
        />
      </div>
      </Container>
    </section>
  );
}
