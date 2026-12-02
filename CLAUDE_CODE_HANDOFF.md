# Build: Al-Hoot Office website (مكتب الحوت) — Next.js

You are building a production website from an approved design. The design reference file is `design-reference.html` (attached alongside this file). It is written in a custom template format (`<x-dc>`, `<sc-for>`, `<sc-if>`, `{{ holes }}` filled from the `renderVals()` script at the bottom), so **do not run it** — read it as the source of truth for layout, spacing, colors, copy and behavior, and rebuild it as clean React components.

## Stack
- Next.js (App Router, TypeScript), Tailwind CSS, deploy on Vercel.
- Font: **Cairo** via `next/font/google` (weights 400, 500, 600, 700, 800).
- Icons: **Font Awesome Free** via `@fortawesome/react-fontawesome` + `@fortawesome/free-solid-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-brands-svg-icons`. Use the same icons named in the reference (`fa-whatsapp`, `fa-google`, `fa-phone`, `fa-location-dot`, `fa-star`, `fa-right-left`, `fa-shield-halved`, `fa-envelope-open-text`, `fa-file-signature`, `fa-car-burst`, `fa-truck-pickup`, `fa-rotate-left`, `fa-user-plus`, `fa-id-card`, `fa-user`, `fa-clock`, `fa-plus`/`fa-minus`, `fa-xmark`, `fa-arrow-left`, `fa-diamond-turn-right`, `fa-car`, `fa-image`).
- No UI kit. Keep it lightweight; no animation libraries.

## Global
- `<html lang="ar" dir="rtl">`. The whole layout is right-to-left.
- The page sits in a centered white "card" (max-width 1240px, radius 24px, 1px border `#DCE6DF`) on a light green page background `#EEF3EF`, with 24px outer padding (keep this framed look on desktop; on mobile reduce outer padding to 8px and radius to 16px).
- Must be fully responsive. Every multi-column row wraps to one column on phones. Minimum tap target 44px.

## Color tokens (put these in `tailwind.config` as named colors)
| token | hex | use |
|---|---|---|
| ink | `#0B1F14` | main text |
| green-900 | `#004D26` | dark sections, primary buttons |
| green-800 | `#00602F` | primary button hover |
| green-700 | `#006C35` | icons, links, highlighted words on light bg |
| green-600 | `#00502A` | link hover |
| mint | `#A8E6BF` | buttons/icons on dark bg |
| mint-hover | `#C2F0D3` | mint button hover |
| text-on-dark | `#D7EBDF` | body text on dark green |
| muted | `#3A4D41` | body text |
| muted-2 | `#4B5E52` | secondary text |
| border | `#DCE6DF` | card borders |
| divider | `#E8EFEA` | row dividers |
| tint | `#F3F7F4` | light section backgrounds |
| placeholder | `#E6EFE9` | image placeholders (dark variant `#0B5E33`) |

Button style: fully rounded pills (`rounded-full`), bold text. Hover = background color change only (no movement, no shadows growing).

## Business data (real — use exactly)
- Name: **مكتب الحوت** — subtitle: نقل ملكية وتأمين سيارات
- Located inside: **معرض بركات الحوت لتجارة السيارات**, معارض القادسية
- Address: حي وادي الرياح، القادسية، الرياض 13261 — coordinates 24.8304852, 46.8317706
- Phone / WhatsApp: **057 065 6310** → `tel:+966570656310`, `https://wa.me/966570656310`
- Hours: السبت–الخميس ١٠ص–١م و ٤–٩م · الجمعة ٤–٩م
- Google rating: **5.0 from 13 reviews**
- Google Maps listing: `https://www.google.com/maps?cid=14781866165242084143`
- Directions link: `https://www.google.com/maps/dir/?api=1&destination=24.8304852,46.8317706`
- Ownership transfer price: **٣٥٠ ريال** (do NOT show prices in the hero)

## Sections, in order (match the reference exactly)
1. **Header** — logo circle (placeholder: green circle with `fa-car`, will be replaced by the real logo) + name/subtitle; nav: الخدمات، الأسعار، التقييمات، الأسئلة، العنوان (anchor links); pill button with phone icon and the number (tel link). On mobile collapse nav into a simple menu button.
2. **Hero** — tint background, two columns: text (H1 «نقل ملكية وتأمين سيارتك» + green line «من مكان واحد», paragraph, buttons «راسلنا على واتساب» (WhatsApp, primary) and «الموقع على الخريطة» (secondary white), then a Google rating link: Google icon + 5 stars + «5.0 · ١٣ تقييم»). Other column: large image placeholder.
3. **Services marquee** — dark green band, an infinite horizontally scrolling strip of service names with icons (mint icons, white text). Pause on hover. Respect `prefers-reduced-motion` (stop). Pure CSS keyframes with duplicated content.
4. **Service cards** — 4 white cards in a responsive grid (`minmax(230px,1fr)`): icon, title, short description, then a full-width dark green pill button «اطلب الخدمة ←». Cards: نقل ملكية / تأمين ضد الغير وشامل / تجهيز خطابات / تجديد استمارة ومعاملات المرور (copy in reference). All 4 cards are white.
5. **About** — left: split card (dark green half with big «5.0», stars, «١٣ تقييم على قوقل» + image placeholder half). Right: H2 «مكتبنا داخل معرض بركات الحوت في معارض القادسية», paragraph, button «احصل على الاتجاهات» (directions link, opens new tab).
6. **Prices** — title + note on the side; a bordered table of 7 rows (icon, name, note, price) + a footer row link «خدمة مش موجودة بالقائمة؟ اسألنا على واتساب». Rows in reference `prices` array.
7. **Two banners** — light banner «بعت سيارتك؟ استرجع باقي مبلغ التأمين» + mint button «اسألنا»; dark banner «تأمين ضد الغير أو شامل، نجيب لك أكثر من سعر» + mint button «اطلب سعر التأمين». Each has an image placeholder on one side.
8. **"What to prepare"** — dark green rounded block: H2 «شو تجهّز قبل ما تكلمنا», text, mint WhatsApp button; two white rows (البائع / المشتري) with icon + requirements text.
9. **Reviews** — H2 «من تقييمات عملائنا على قوقل» + «كل التقييمات» link; 3 bordered cards with the exact review text and name (in reference `reviews`). These are real Google reviews — do not invent more.
10. **FAQ** — side title + WhatsApp link; accordion of 6 questions (one open at a time, plus/minus icon, `aria-expanded`). Use a real `<button>` per question.
11. **Footer** — dark green: name + line, address (links to Maps), hours, phone (tel), mint WhatsApp button.

## Service request popup (important)
- Clicking «اطلب الخدمة» on any service card opens a **modal dialog** (centered, dark translucent overlay, white rounded panel max-width 420px).
- Contents: small label «طلب خدمة», the service name as the title, close (X) button; fields **الاسم** and **رقم الجوال** (tel input, LTR); submit button «أرسل الطلب» with WhatsApp icon — disabled until both fields are filled; helper text under it.
- Submit opens WhatsApp in a new tab with a prefilled message:
  `السلام عليكم، أبغى خدمة: {service}\nالاسم: {name}\nالجوال: {phone}` → `https://wa.me/966570656310?text=` + `encodeURIComponent(...)`.
- Accessibility: `role="dialog"`, `aria-modal`, focus the first field on open, close on Escape and on overlay click, return focus to the button that opened it, lock body scroll while open.
- Also save each request to **Supabase** (table `service_requests`: id, service, name, phone, created_at) via a Next.js Route Handler before opening WhatsApp. If Supabase env vars are missing, skip saving silently. Validate Saudi mobile format (05XXXXXXXX) on the server.

## Images
All images are placeholders for now (`fa-image` + label, colors above). Build an `<ImageSlot>` component that renders `next/image` when a `src` is provided and the placeholder otherwise, so real photos can be dropped into `/public/images/` later: `hero`, `about`, `banner-refund`, `banner-insurance`, `logo`.

## SEO
- `<title>`: مكتب الحوت — نقل ملكية وتأمين سيارات في معارض القادسية بالرياض
- Meta description in Arabic, Open Graph tags, `lang="ar"`.
- JSON-LD `LocalBusiness` (AutoDealer or ProfessionalService) with name, address, geo, telephone, openingHours, aggregateRating 5.0 / 13.

## Quality bar
- Do not add sections, stats, testimonials or claims that are not in the reference.
- No decorative-only buttons, no eyebrow labels above headings, no gradient backgrounds, no hover lift animations.
- Lighthouse: aim for 95+ on performance and accessibility. Text contrast ≥ 4.5:1.
- When done: run the dev server, check desktop (1440px) and mobile (390px), fix layout issues, then give me deploy steps for Vercel.
