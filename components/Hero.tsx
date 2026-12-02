import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { business, links } from "@/lib/site";
import { resolveImage } from "@/lib/images";
import Container from "./Container";
import ImageSlot from "./ImageSlot";
import Stars from "./Stars";

export default function Hero() {
  return (
    <section className="bg-[#F0F5F1] lg:flex lg:items-center">
      {/* Below lg: text in the shared container, then the 3:2 image full width under it.
          From lg: two halves. The text half's start padding equals the shared Container's
          offset, so the text lines up with the header logo. The image half gets the same
          offset on its left side, so the image lines up with the header's phone button and
          both sides are symmetrical. The hero is as tall as the taller of the two halves, and
          the other one is centred vertically. */}
      <div className="w-full lg:w-1/2 lg:ps-[max(2.5rem,calc((100%-1240px)/2+2.5rem))] lg:pe-10">
      <Container className="lg:max-w-none lg:px-0">
        <div className="flex min-w-0 flex-col justify-center gap-5 py-10 sm:py-16">
          <h1 className="m-0 text-[34px] font-extrabold leading-[1.3] sm:text-[44px] lg:text-[56px] lg:leading-[1.25]">
            نقل ملكية وتأمين سيارتك
            <br />
            <span className="text-green-700">من مكان واحد</span>
          </h1>
          <p className="m-0 max-w-[480px] text-base leading-[1.9] text-muted sm:text-lg">
            مكتبنا داخل معرض بركات الحوت في معارض القادسية. نخلّص لك نقل الملكية والتأمين ضد الغير أو
            الشامل، وتقدر تخلّص معنا على واتساب لو كنت برا الرياض.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={links.whatsapp} className="btn btn-dark min-h-[48px] gap-2.5 px-[26px] text-base">
              <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-xl" />
              راسلنا على واتساب
            </a>
            <a href={links.maps} className="btn btn-light min-h-[48px] gap-2.5 px-6 text-base">
              <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" className="text-green-700" />
              الموقع على الخريطة
            </a>
          </div>
          <a
            href={links.maps}
            className="inline-flex min-h-[44px] items-center gap-2 self-start text-[15px] text-muted no-underline"
            aria-label={`تقييمنا على قوقل ${business.rating.value} من 5 بناءً على ${business.rating.countAr} تقييم`}
          >
            <FontAwesomeIcon icon={faGoogle} aria-hidden="true" />
            <Stars className="text-[13px] text-green-700" />
            <span>
              {business.rating.value} · {business.rating.countAr} تقييم
            </span>
          </a>
        </div>
      </Container>
      </div>
      {/* Image half: left padding mirrors the text half's right-side offset (physical left, so it's the screen's left edge in RTL). */}
      <div className="w-full lg:w-1/2 lg:flex-none lg:pl-[max(2.5rem,calc((100%-1240px)/2+2.5rem))]">
        <ImageSlot
          src={resolveImage("hero-v2")}
          alt="رسم توضيحي لرجل بالزي السعودي يحمل لوحة «خدمات المرور» بجانب سيارة فضية، وحولهما أيقونات وثائق وتأمين."
          label="صورة رئيسية"
          iconSize={36}
          priority
          // Image width: 580px from 1240px, 50vw − 40px at 1024–1239px, full width below.
          // object-fit: cover draws the 1.83:1 file 1.22x wider than the 3:2 box, so sizes = image width x 1.22.
          sizes="(min-width: 1240px) 709px, (min-width: 1024px) calc((50vw - 40px) * 1.22), 122vw"
          className="aspect-[3/2] w-full"
        />
      </div>
    </section>
  );
}
