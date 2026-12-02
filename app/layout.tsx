import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import { business, siteUrl } from "@/lib/site";
import { businessJsonLd, jsonLdScript } from "@/lib/jsonld";

// Font Awesome CSS is imported above; don't let it inject a second copy at runtime.
config.autoAddCss = false;

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-cairo",
});


const title = "مكتب الحوت — نقل ملكية وتأمين سيارات في معارض القادسية بالرياض";
const description =
  "مكتب الحوت داخل معرض بركات الحوت لتجارة السيارات في معارض القادسية بالرياض: نقل ملكية السيارات عبر أبشر، تأمين ضد الغير وشامل، تجهيز خطابات وتجديد الاستمارة. وتقدر تخلّص معنا على واتساب لو كنت برا الرياض.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "/",
    siteName: business.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#004D26",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = { "@context": "https://schema.org", ...businessJsonLd };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(jsonLd)}
        />
      </body>
    </html>
  );
}
