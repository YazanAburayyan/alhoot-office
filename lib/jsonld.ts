import { business, links, siteUrl } from "./site";

export const businessId = `${siteUrl}/#business`;

export const businessJsonLd = {
  "@type": "ProfessionalService",
  "@id": businessId,
  name: business.name,
  description: business.tagline,
  url: siteUrl,
  telephone: business.phoneE164,
  hasMap: links.maps,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.host}، معارض القادسية`,
    addressLocality: "الرياض",
    addressRegion: "منطقة الرياض",
    postalCode: "13261",
    addressCountry: "SA",
  },
  geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "10:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "16:00",
      closes: "21:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: business.rating.count,
    bestRating: "5",
  },
};

/** Renders a JSON-LD script; `<` is escaped so text can't close the tag. */
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
