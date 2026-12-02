import { resolveImageWithSize } from "@/lib/images";
import Container from "./Container";
import ImageSlot from "./ImageSlot";
import FaqAccordion from "./FaqAccordion";

export default function Faq() {
  const faqImage = resolveImageWithSize("faq");
  // The file's own width/height, so object-fit: cover shows the whole picture. 4:5 if there's no file yet.
  const faqRatio = faqImage.width && faqImage.height ? `${faqImage.width} / ${faqImage.height}` : "4 / 5";

  return (
    <section id="faq" className="pb-12 pt-8">
      <Container className="flex flex-wrap gap-6 sm:gap-10">
      {/* Heading + image. Sits at the top beside the questions (not stretched to the list's height). */}
      <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-6 self-start">
        <h2 className="m-0 text-[26px] font-bold sm:text-[32px]">أسئلة تجينا كثير</h2>
        <ImageSlot
          src={faqImage.src}
          alt="رسم توضيحي لموظف وموظفة يلبسان سماعات رأس على مكتب عليه شاشة وجهاز لوحي، يردّان على استفسارات العملاء."
          // The box takes the file's own ratio, so cover draws it at exactly the box size: sizes = column width.
          // Column: 373px from 1240px, about (100vw − 120px) / 3 when beside the list (960px+), full width when stacked.
          sizes="(min-width: 1240px) 373px, (min-width: 960px) calc((100vw - 120px) / 3), calc(100vw - 48px)"
          style={{ aspectRatio: faqRatio }}
          className="w-full rounded-2xl"
        />
      </div>
      <FaqAccordion />
      </Container>
    </section>
  );
}
