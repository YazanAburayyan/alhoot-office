import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt, faCircleCheck, faFileArrowUp, faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import ImageSlot from "@/components/ImageSlot";
import ServiceCard, { ServiceGrid } from "@/components/ServiceCard";
import FeaturedServiceCard from "@/components/FeaturedServiceCard";
import { getService, serviceItems, servicesIndex, type ServiceItem } from "@/lib/services";
import { resolveImageWithSize } from "@/lib/images";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: `${servicesIndex.title} — مكتب الحوت`,
  description: servicesIndex.subtitle,
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: servicesIndex.title, description: servicesIndex.subtitle },
};

const FEATURED_SLUGS = ["instant-ownership-transfer", "individual-insurance"];

const trust = [
  { icon: faCircleCheck, label: "الإجراءات عبر أبشر" },
  { icon: faBolt, label: "غالباً بنفس اليوم" },
  { icon: faShieldHalved, label: "نتعامل مع شركات تأمين معتمدة" },
];

const steps = [
  { icon: faWhatsapp, title: "تواصل معنا", text: "راسلنا على واتساب واختار الخدمة." },
  { icon: faFileArrowUp, title: "ابعت الأوراق", text: "صوّر الأوراق المطلوبة وابعتها لنا." },
  { icon: faCircleCheck, title: "استلم معاملتك", text: "نخلّص الإجراءات ونبلغك أول ما تكتمل." },
];

export default function ServicesPage() {
  const featured = FEATURED_SLUGS.map(getService).filter((s): s is ServiceItem => !!s);
  const rest = serviceItems.filter((s) => !FEATURED_SLUGS.includes(s.slug));
  const heroImage = resolveImageWithSize("services-hero-v3");
  // The box uses the file's own ratio, so contain fills it exactly (no empty space). 4:3 if there's no file.
  const heroRatio = heroImage.width && heroImage.height ? `${heroImage.width} / ${heroImage.height}` : "4 / 3";

  return (
    <>
      <Header />
      <main>
        {/* 1. Hero band */}
        <section className="bg-tint py-8 lg:py-14">
          <Container className="grid items-center gap-10 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col items-start gap-4">
              <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-sm font-bold text-green-700 ring-1 ring-border">
                {servicesIndex.pill}
              </span>
              <h1 className="m-0 text-[30px] font-extrabold leading-[1.35] sm:text-[40px]">{servicesIndex.title}</h1>
              <p className="m-0 max-w-[600px] text-base leading-[1.9] text-muted sm:text-lg">{servicesIndex.subtitle}</p>
              {/* Trust strip: one white pill when it fits on one row (640–1023px, where the hero stacks, and
                  1280px+). Stacked lines in a rounded box on phones and at 1024–1279px, where the text column
                  is too narrow for all three items in one row. */}
              <ul className="m-0 mt-2 flex list-none flex-col gap-2 rounded-2xl bg-white p-4 sm:flex-row sm:items-center sm:gap-x-6 sm:rounded-full sm:px-6 sm:py-3 lg:flex-col lg:items-start lg:gap-2 lg:rounded-2xl lg:p-4 xl:flex-row xl:items-center xl:gap-x-6 xl:rounded-full xl:px-6 xl:py-3">
                {trust.map((t) => (
                  <li key={t.label} className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <FontAwesomeIcon icon={t.icon} aria-hidden="true" className="text-green-700" />
                    {t.label}
                  </li>
                ))}
              </ul>
            </div>
            <ImageSlot
              src={heroImage.src}
              alt="رسم توضيحي لسيارة بيضاء بجانب وثيقة ملكية ووثيقة تأمين ومفتاح سيارة ودرع حماية أخضر."
              label="صورة الخدمات"
              iconSize={36}
              priority
              fit="contain"
              // Box has the file's ratio, so contain draws the image at exactly the box size.
              sizes="(min-width: 1240px) 560px, (min-width: 1024px) calc(50vw - 60px), calc(100vw - 48px)"
              style={{ aspectRatio: heroRatio }}
              // From lg the image takes the first (right-hand, RTL) column and the text the left; stacked on phones: text, then image.
              className="w-full lg:order-first"
            />
          </Container>
        </section>

        {/* 2. Featured services */}
        <section className="pt-10 sm:pt-14">
          <Container>
            <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-2">
              {featured.map((s) => (
                <li key={s.slug} className="flex">
                  <FeaturedServiceCard icon={s.icon} title={s.title} description={s.shortDescription} slug={s.slug} />
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* 3. Remaining services */}
        <section className="pb-12 pt-5 sm:pb-16">
          <Container>
            <ServiceGrid>
              {rest.map((s) => (
                <li key={s.slug} className="flex">
                  <ServiceCard icon={s.icon} title={s.title} description={s.shortDescription} slug={s.slug} headingLevel="h2" />
                </li>
              ))}
            </ServiceGrid>
          </Container>
        </section>

        {/* 4. Three steps */}
        <section className="bg-white pb-14 pt-4 sm:pb-20">
          <Container className="flex flex-col items-center">
            <h2 className="m-0 text-center text-[26px] font-bold sm:text-[32px]">ثلاث خطوات لإنجاز معاملتك</h2>
            <ol className="m-0 mt-10 grid w-full list-none gap-10 p-0 md:grid-cols-3 md:gap-8">
              {steps.map((s) => (
                <li key={s.title} className="flex flex-col items-center text-center">
                  <span
                    aria-hidden="true"
                    className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E8F3EC] text-[36px] text-green-700"
                  >
                    <FontAwesomeIcon icon={s.icon} />
                  </span>
                  <h3 className="m-0 mt-5 text-xl font-bold">{s.title}</h3>
                  <p className="m-0 mt-2 text-base leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <a href={links.whatsapp} className="btn btn-dark mt-10 min-h-[48px] gap-2.5 px-7 text-base">
              <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-xl" />
              ابدأ الآن على واتساب
            </a>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
