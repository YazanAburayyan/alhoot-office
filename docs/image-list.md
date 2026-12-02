# Image list: مكتب الحوت website

Every image slot on the site, listed once. File names are exactly what the code (or Next.js) looks for.

**Status key**
- ✅ **Works now**: drop the file in and redeploy; it replaces the placeholder automatically.
- ⚠️ **Not wired up yet**: the code does not look for this file yet. It needs a code change before it shows on the site.

**Accepted formats for `public/images/*`:** `.webp`, `.avif`, `.jpg`, `.jpeg`, `.png`, `.svg`. Use one file per name. If two exist, the code picks the first in that order (WebP wins). Images are detected at build time, so redeploy after adding them. Next.js resizes and converts photos for each screen automatically, so upload one high-quality file per slot.

**Recommended size** = 2x the largest size the slot is displayed at (measured in the browser at 390–2560px widths), rounded to a common size.

---

## 1) Homepage

| # | File name & path to save it as | Where it appears (page + section) | Aspect ratio | Recommended size (px) | Max file size | What the photo should show |
|---|---|---|---|---|---|---|
| 1 | `public/images/hero-v2.webp` (or `.jpg` / `.png` / `.avif`) ✅ | Homepage → hero (left half on desktop, full width under the text on mobile) | 3:2 | 2048 × 1365 | 400 KB | صورة واسعة لمكتب الحوت داخل معرض بركات الحوت، أو موظف يخدم عميل عند المكتب |
| 2 | `public/images/prices-v3.webp` (or `.jpg` / `.png` / `.avif`) ✅ | Homepage → prices section, under the description, next to the prices table | 4:5 | 800 × 1000 | 200 KB | مكتب الحوت داخل معرض بركات الحوت |
| 3 | `public/images/banner-refund-v2.webp` (or `.jpg` / `.png` / `.avif`) ✅ | Homepage → light banner «بعت سيارتك؟ استرجع باقي مبلغ التأمين» | 1:1 | 1200 × 1200 | 200 KB | تسليم مفتاح سيارة بين شخصين بعد البيع، بدون وجوه أو لوحات واضحة |
| 4 | `public/images/banner-insurance-v2.webp` (or `.jpg` / `.png` / `.avif`) ✅ | Homepage → dark green banner «تأمين ضد الغير أو شامل» | 1:1 | 1200 × 1200 | 200 KB | سيارة حديثة نظيفة داخل المعرض توحي بالأمان، تناسب الخلفية الخضراء الداكنة |
| 5 | `public/images/faq.webp` (or `.jpg` / `.png` / `.avif`) ✅ | Homepage → FAQ section, under the heading «أسئلة تجينا كثير», beside the questions | ≈ 1.085:1 (the file's own ratio, nearly square) | 1856 × 1711 (current file) | 250 KB | موظفين خدمة عملاء يردّون على استفسارات العملاء من مكتب |

**Fixed shapes (each slot keeps the same aspect ratio on every screen, so the crop never changes between devices):**
- **Hero 3:2:** 720 × 480 at 1440px, 960 × 640 at 1920px, full width under the text on mobile (390 × 260).
- **Prices 4:5:** 360 × 450 on desktop; on mobile up to 420 × 525, centred above the table.
- **Banners 1:1:** a 228 × 228 square beside the text on desktop; a full-width square under the text on mobile (342 × 342).
- **FAQ, file's own ratio:** the box takes the width and height of `faq.webp` itself (now 1856 × 1711, about 1.085:1), so the whole picture shows with nothing cropped. It fills the column width: 373 × 344 at 1440px, full width on mobile. A new file in a different shape changes the box to match at the next build.
- **Crop:** always centred (`object-position: center`). Supply images already in these shapes, and nothing gets cut.
- **About card:** no photo; it shows an interactive Google Map of the showroom.

---

## 2) Services

| # | File name & path to save it as | Where it appears (page + section) | Aspect ratio | Recommended size (px) | Max file size | What the photo should show |
|---|---|---|---|---|---|---|
| 6 | `public/images/services-hero-v3.webp` (or `.jpg` / `.png` / `.avif`) ✅ | `/services` → hero band, left column beside the title | the file's own ratio (now 647 × 385, ≈ 1.68:1), whole image shown (`contain`); transparent background blends into the band | current file 647 × 385 (29 KB) — at least 1120 px wide recommended for sharp 2× screens | 250 KB | رسم توضيحي لخدمات السيارات (ملكية وتأمين) على خلفية فاتحة أو شفافة |

The per-service images below:

⚠️ **The per-service images are not wired up yet.** The service pages (`/services` and `/services/{slug}`) currently show icons only, and the code does not look for these files. The paths below are the proposed names; they need a code change to appear (e.g. a photo at the top of each service page). The sizes assume a photo up to about 800 px wide on the page.

| # | File name & path to save it as | Where it appears (page + section) | Aspect ratio | Recommended size (px) | Max file size | What the photo should show |
|---|---|---|---|---|---|---|
| 7 | `public/images/services/instant-ownership-transfer.jpg` ⚠️ | `/services/instant-ownership-transfer` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | مفتاح سيارة يُسلَّم من البائع للمشتري مع أوراق الاستمارة |
| 8 | `public/images/services/individual-insurance.jpg` ⚠️ | `/services/individual-insurance` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | سيارة عائلية حديثة مع وثيقة تأمين أو رمز درع |
| 9 | `public/images/services/deceased-ownership-transfer.jpg` ⚠️ | `/services/deceased-ownership-transfer` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | ملف مستندات رسمية على مكتب بأسلوب هادئ ومحترم، بدون أشخاص |
| 10 | `public/images/services/company-insurance.jpg` ⚠️ | `/services/company-insurance` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | صف سيارات أسطول شركة متطابقة في موقف |
| 11 | `public/images/services/motorcycle-transfer.jpg` ⚠️ | `/services/motorcycle-transfer` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | دراجة نارية (دباب) واقفة في المعرض |
| 12 | `public/images/services/plate-replacement.jpg` ⚠️ | `/services/plate-replacement` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | مؤخرة سيارة مع لوحة مموّهة أو غير مقروءة |
| 13 | `public/images/services/plate-conversion.jpg` ⚠️ | `/services/plate-conversion` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | سيارة نقل (بيك أب أو فان) بجانب سيارة خصوصي، بدون لوحات مقروءة |
| 14 | `public/images/services/insurance-refund.jpg` ⚠️ | `/services/insurance-refund` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | تسليم مفتاح سيارة مباعة مع إحساس باسترجاع المبلغ |
| 15 | `public/images/services/company-to-individual-transfer.jpg` ⚠️ | `/services/company-to-individual-transfer` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | سيارة شركة يستلمها فرد في المعرض |
| 16 | `public/images/services/individual-to-company-transfer.jpg` ⚠️ | `/services/individual-to-company-transfer` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | سيارة تدخل أسطول منشأة، مع ملف سجل تجاري |
| 17 | `public/images/services/vehicle-user-management.jpg` ⚠️ | `/services/vehicle-user-management` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | سائق يستلم مفتاح سيارة من مالكها، من الخلف أو بدون وجوه |
| 18 | `public/images/services/transport-authority-letters.jpg` ⚠️ | `/services/transport-authority-letters` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | خطاب رسمي مختوم على مكتب بجانب مفتاح مركبة نقل |
| 19 | `public/images/services/operating-driver-cards.jpg` ⚠️ | `/services/operating-driver-cards` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | سيارة ليموزين أو مركبة نقل مع بطاقة تشغيل (بدون بيانات مقروءة) |
| 20 | `public/images/services/model-color-update.jpg` ⚠️ | `/services/model-color-update` (proposed: page header) | 16:10 | 1600 × 1000 | 250 KB | سيارة بلون جديد لامع بعد الرش أو التعديل |

---

## 3) Logo & icons

| # | File name & path to save it as | Where it appears (page + section) | Aspect ratio | Recommended size (px) | Max file size | What the photo should show |
|---|---|---|---|---|---|---|
| 21 | `public/images/logo.svg` (preferred) or `logo.png` (or `.webp`) ✅ | Every page → header, inside the 48 px circle next to «مكتب الحوت» | 1:1 | SVG, or PNG 512 × 512 (shown at 48 × 48) | 50 KB (SVG ~20 KB) | شعار مكتب الحوت |
| 22 | `app/icon.png` (Next.js also accepts `app/icon.svg`, `app/icon.ico`, or `app/favicon.ico`) ✅ | Browser tab icon (favicon) on every page | 1:1 | 512 × 512 | 100 KB | رمز مبسّط من الشعار يبقى واضحاً بحجم صغير جداً |
| 23 | `app/apple-icon.png` ✅ | iPhone/iPad home-screen icon when the site is saved | 1:1 | 180 × 180 | 50 KB | رمز الشعار على خلفية خضراء #004D26 بدون شفافية |

**Notes:**
- **Logo:** it's cropped to a **circle** and sits on the dark green `#004D26` background. Keep the mark inside the middle 80% of the square so the corners can be cut off. **Transparent PNG or SVG: yes**, if the mark is light-coloured (white or mint `#A8E6BF`) so it shows on the green. A dark logo needs to fill the whole square, background included.
- **Favicon:** use only one of the file names listed. A transparent PNG or SVG is fine.
- **apple-touch-icon:** **no transparency**, because iOS fills transparent areas with black. Use a solid green background with rounded-corner-safe padding; iOS rounds the corners itself.

---

## 4) Social sharing

| # | File name & path to save it as | Where it appears (page + section) | Aspect ratio | Recommended size (px) | Max file size | What the photo should show |
|---|---|---|---|---|---|---|
| 24 | `app/opengraph-image.jpg` (or `.png`) ✅ | Link preview when the homepage is shared (WhatsApp, X, Facebook, iMessage) | 1.91:1 | 1200 × 630 | 300 KB | صورة المكتب مع اسم «مكتب الحوت» وسطر «نقل ملكية وتأمين سيارات» ورقم 057 065 6310 |
| 25 | `app/services/opengraph-image.jpg` (or `.png`) ✅ | Link preview when `/services` is shared | 1.91:1 | 1200 × 630 | 300 KB | صورة مع عنوان «خدمات نقل ملكية فوري وتأمين السيارات في الرياض» وشعار المكتب |

**Notes:**
- Keep text and the logo inside the centre 1000 × 500. Some apps crop the edges, and WhatsApp shows a small square thumbnail.
- WhatsApp often ignores share images over ~300 KB, so stay under that.
- Whether the individual service pages (`/services/{slug}`) pick up the `/services` image hasn't been checked. Check it after the file is added.

---

## قائمة التحقق

- **العدد الإجمالي: ٢٥ صورة.**
  - ١١ تشتغل مباشرة بمجرد إضافتها: ٥ للصفحة الرئيسية، وصورة صفحة الخدمات، والشعار، والأيقونتين، وصورتي المشاركة.
  - ١٤ صورة للخدمات تحتاج تعديل في الكود قبل ما تظهر.
- **الصيغة المفضّلة:** ‏WebP للصور (جودة ٨٠٪ تقريباً)، و JPG مقبول. الشعار بصيغة SVG، أو PNG بخلفية شفافة. أيقونة آبل PNG بدون شفافية، وصور المشاركة JPG.
- **الالتزام بالأسماء:** أسماء الملفات لازم تكون مطابقة تماماً للمكتوب فوق، بحروف إنجليزية صغيرة.
- **تنبيهات مهمة:**
  - لا تستخدم شعار الدولة (النخلة والسيفين) ولا أي شعار حكومي.
  - لا تظهر لوحات سيارات مقروءة. موّه اللوحة أو صوّر من زاوية ما تبيّنها.
  - لا تنشر وجوه العملاء إلا بإذن مكتوب منهم.
  - تأكد إن عندك حق استخدام كل صورة: صوّرها بنفسك، أو من موقع صور مرخّصة.
