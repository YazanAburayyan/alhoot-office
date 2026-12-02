# مكتب الحوت — website

Next.js (App Router, TypeScript) + Tailwind CSS v3. Arabic, right-to-left.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

## Where things live

| What | File |
|---|---|
| All copy & business data (services, prices, reviews, FAQ, links) | `lib/site.ts` |
| Colour tokens | `tailwind.config.ts` |
| SEO title/description, Open Graph, JSON-LD | `app/layout.tsx` |
| Service-request popup | `components/ServiceRequestModal.tsx` |
| Save-request API (Supabase) | `app/api/service-request/route.ts` |
| Supabase table | `supabase/schema.sql` |

## Adding real photos

Put files in `public/images/` with these names (any of `.webp .avif .jpg .jpeg .png .svg`):

`hero`, `about`, `banner-refund`, `banner-insurance`, `logo`

Example: `public/images/hero.jpg`. Images are detected at build time, so rebuild or redeploy after adding them. The logo is shown inside a 48px circle.

## Supabase (optional)

1. In Supabase, open **SQL Editor** and run `supabase/schema.sql`.
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API) as environment variables.

If those variables are missing, requests are not saved, but WhatsApp still opens normally.
The service-role key is only used on the server. Never prefix it with `NEXT_PUBLIC_`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to vercel.com → **Add New → Project** → import the repo. The framework is detected as Next.js automatically; keep the default settings.
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL`: your final URL, e.g. `https://alhoot.sa`
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (optional)
4. Click **Deploy**.
5. Custom domain: Project → **Settings → Domains** → add the domain and set the DNS records Vercel shows. Then update `NEXT_PUBLIC_SITE_URL` and redeploy.

Or deploy from the command line: `npm i -g vercel && vercel` (preview), then `vercel --prod`.
