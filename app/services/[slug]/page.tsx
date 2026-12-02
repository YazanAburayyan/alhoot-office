import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faCircleCheck, faPhone } from "@fortawesome/free-solid-svg-icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import ServiceCard from "@/components/ServiceCard";
import RequestServiceButton from "@/components/RequestServiceButton";
import { DOCUMENTS_ON_REQUEST_NOTE, getService, otherServices, serviceItems } from "@/lib/services";
import { business, links, siteUrl } from "@/lib/site";
import { businessJsonLd, jsonLdScript } from "@/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceItems.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const title = s.seoTitle ?? `${s.title} — مكتب الحوت`;
  const description = s.metaDescription ?? s.shortDescription;
  return {
    title,
    description,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { url: `/services/${s.slug}`, title, description },
  };
}

function gridFor(count: number) {
  if (count >= 3) return "grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))]";
  if (count === 2) return "grid-cols-1 md:grid-cols-2";
  return "grid-cols-1";
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const groups = s.requirementGroups ?? [];
  const pageUrl = `${siteUrl}/services/${s.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: s.title,
        description: s.metaDescription ?? s.shortDescription,
        url: pageUrl,
        provider: businessJsonLd,
        areaServed: { "@type": "City", name: "الرياض" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "الخدمات", item: `${siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: s.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <section className="bg-tint py-10 sm:py-14">
          <Container className="flex flex-col items-start gap-5">
            <nav aria-label="مسار التصفح" className="text-sm text-muted-2">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/services" className="inline-flex min-h-[44px] items-center font-semibold text-green-700">
                    الخدمات
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{s.title}</li>
              </ol>
            </nav>
            <FontAwesomeIcon icon={s.icon} aria-hidden="true" className="text-[36px] text-green-700" />
            <h1 className="m-0 text-[30px] font-extrabold leading-[1.35] sm:text-[40px]">{s.title}</h1>
            <p className="m-0 max-w-[720px] text-base leading-[1.9] text-muted sm:text-lg">
              {s.intro || s.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <RequestServiceButton service={s.title} />
              <a href={links.whatsapp} className="btn btn-light min-h-[48px] gap-2.5 px-6 text-base">
                <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-xl text-green-700" />
                اسألنا على واتساب
              </a>
            </div>
          </Container>
        </section>

        {(groups.length > 0 || s.documentsOnRequest) && (
          <section className="py-10 sm:py-12" aria-label="المتطلبات">
            <Container className="flex flex-col gap-[18px]">
              {groups.length > 0 && (
                <div className={`grid gap-[18px] ${gridFor(groups.length)}`}>
                  {groups.map((g, gi) => (
                    <div key={gi} className="flex flex-col gap-4 rounded-[18px] border border-border p-6">
                      <h2 className="m-0 text-xl font-bold leading-[1.5]">{g.heading ?? "المتطلبات"}</h2>
                      <ul className="flex flex-col gap-3">
                        {g.items.map((item, ii) => (
                          <li key={ii} className="flex items-start gap-3 text-base leading-[1.8]">
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              aria-hidden="true"
                              className="mt-[7px] flex-none text-green-700"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {s.documentsOnRequest && (
                <p className="m-0 flex items-start gap-3 rounded-[18px] bg-tint p-6 text-base font-semibold leading-[1.8]">
                  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="mt-1 flex-none text-xl text-green-700" />
                  {DOCUMENTS_ON_REQUEST_NOTE}
                </p>
              )}
            </Container>
          </section>
        )}

        <section className="on-dark bg-green-900 py-10 text-white">
          <Container className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="m-0 text-[24px] font-bold leading-[1.45] sm:text-[30px]">جهّز الأوراق وابعتها لنا على واتساب</h2>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={links.whatsapp} className="btn btn-mint min-h-[48px] gap-2 px-6 text-base">
                <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-xl" />
                راسلنا على واتساب
              </a>
              <a
                href={links.tel}
                className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-semibold text-white no-underline hover:text-mint-hover"
              >
                <FontAwesomeIcon icon={faPhone} aria-hidden="true" className="text-mint" />
                <span dir="ltr">{business.phoneDisplay}</span>
              </a>
            </div>
          </Container>
        </section>

        <section className="py-10 sm:py-12">
          <Container className="flex flex-col gap-5">
            <h2 className="m-0 text-[26px] font-bold sm:text-[32px]">خدمات أخرى</h2>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-[18px]">
              {otherServices(s.slug).map((o) => (
                <li key={o.slug} className="flex">
                  <ServiceCard icon={o.icon} title={o.title} description={o.shortDescription} slug={o.slug} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
    </>
  );
}
