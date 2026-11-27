# Ahmed Abdelsalam Nassar — Personal Digital Hub

A premium, single-page personal portfolio for **Ahmed Abdelsalam Nassar** — Communication Engineer and Software Developer. Dark-tech visual identity, fully responsive, bilingual (English default + Arabic), and content-driven through one configuration file.

---

## 1. What is included

- **One-page architecture** with smooth anchor navigation: Hero, About, Projects, Certificates, Contact, Footer.
- **Bilingual UI** — English is the default language; visitors can switch to Arabic instantly. The choice is saved in `localStorage`, the document switches to `dir="rtl"`, and an Arabic font (IBM Plex Sans Arabic) is applied automatically.
- **Larger, more readable typography** — 17px base on mobile, 18px on desktop, with a fluid hero and section scale.
- **Premium visual system** — deep navy surfaces, electric-blue accents, subtle grid lighting, restrained glass effects, and consistent card proportions.
- **Real live project previews** — projects with a `liveUrl` render the actual website inside the card through a lazy-loaded, sandboxed `<iframe>`, with a branded skeleton until it paints.
- **Mobile project carousel** — below 768px the grid becomes a snap carousel with ping-pong autoplay (left → right → left), previous/next arrows, pause/play, a live counter, and native touch dragging.
- **Floating WhatsApp button** — always reachable, brand-green, pulse halo, mirrored to the bottom-left in Arabic (RTL), and hidden automatically when no WhatsApp link exists.
- **Strong but tasteful motion** — scroll progress bar, hero aurora and cursor spotlight, floating portrait with a rotating ring, animated gradient name, infinite skills marquee, scroll reveals, 3D tilt cards with a cursor sheen, button shine, and a WhatsApp pulse. Everything respects `prefers-reduced-motion`.
- **Functional project filtering** — All / Software / Engineering / Business, with live counts, animated transitions, and no page reload.
- **Working actions** — copy-profile-link with confirmation, external social links, email (when configured), WhatsApp, project links, smooth scrolling, and back-to-top.
- **Smart hiding** — accounts, contact methods, verification buttons, and project links only render when a real URL exists.
- **Centralized content** in `data/site.ts`; interface labels in `data/ui.ts`.
- **SEO ready** — metadata, canonical URL, Open Graph and Twitter/X cards, generated favicon/apple icon, robots, sitemap, and Person JSON-LD.
- **Accessibility** — semantic landmarks, skip link, keyboard focus states, `aria-pressed` filters, accessible labels, reduced-motion support, and external-link security attributes.
- **Graceful project artwork** — no broken images. Abstract, branded placeholders are generated in CSS until real screenshots are supplied, and content stays visible even when JavaScript is disabled.

---

## 2. Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React + inline brand SVGs |
| Motion | Framer Motion (subtle, reduced-motion aware) |
| Fonts | Inter, JetBrains Mono, IBM Plex Sans Arabic via `next/font` |
| Hosting | Vercel (Hobby) |

No database, authentication, or admin panel is required.

---

## 3. Run locally

Requirements: Node.js 18.18+ (Node 20+ recommended) and npm.

```bash
cd D:\ahmed-nassar-hub
npm install
npm run dev
```

Open **http://localhost:3000**.

Production check:

```bash
npm run build
npm start
```

---

## 4. Project structure

```
app/
  layout.tsx            Root layout, fonts, SEO metadata, JSON-LD, locale bootstrap
  page.tsx              The single page
  globals.css           Design tokens, typography scale, RTL rules, motion preferences
  opengraph-image.tsx   Generated 1200×630 social preview
  twitter-image.tsx     Generated X/Twitter preview
  icon.tsx              Generated favicon
  apple-icon.tsx        Generated Apple touch icon
  robots.ts             robots.txt
  sitemap.ts            sitemap.xml (active when a site URL is configured)
components/
  LanguageProvider.tsx  EN/AR state, direction, saved preference, metadata updates
  LanguageSwitcher.tsx  Segmented desktop control + compact mobile toggle
  Header.tsx            Sticky nav, scroll-spy, share/copy, mobile menu
  HeroSection.tsx       Portrait, identity, socials, CTAs, scroll cue, spotlight
  TechMarquee.tsx       Infinite skills ticker
  AboutSection.tsx      Professional interests, focus areas, skills
  ProjectsSection.tsx   Filterable grid, live iframe previews, mobile carousel
  ProjectArtwork.tsx    Abstract placeholder artwork (no fake screenshots)
  CertificatesSection.tsx
  ContactSection.tsx
  Footer.tsx
  FloatingWhatsApp.tsx  Persistent WhatsApp action
  ScrollProgress.tsx    Reading-progress bar
  Reveal.tsx            Scroll-triggered entrance wrapper
  SectionHeading.tsx
  SocialIcons.tsx
  OpenGraphCard.tsx
  SkipLink.tsx
data/
  site.ts               ALL personal content and links (bilingual)
  ui.ts                 ALL interface labels (English + Arabic)
public/
  profile/profile.jpg   Portrait (replace with your own file at the same path)
  projects/             Add real project screenshots here
```

---

## 5. Customization

### 5.1 Content

Everything personal lives in **`data/site.ts`**. Localized fields use:

```ts
bio: {
  en: "English text",
  ar: "النص العربي",
}
```

Add a project by appending an object to `projects`:

```ts
{
  id: "my-project",
  title: { en: "My Project", ar: "مشروعي" },
  monogram: "MP",
  category: "Software", // "Software" | "Engineering" | "Business"
  type: { en: "Web App", ar: "تطبيق ويب" },
  description: { en: "...", ar: "..." },
  tags: ["React", "TypeScript"],
  status: { en: "In development", ar: "قيد التطوير" },
  image: "/projects/my-project.webp", // optional
  liveUrl: "https://example.com",     // optional; renders a live in-card preview
  repoUrl: "",                        // optional; used when liveUrl is empty
}
```

No component needs to be edited to add, remove, or hide a project.

### 5.2 Language

- Default: **English** (`en`).
- Toggle in the header (EN / AR). On small screens the segmented control collapses into a compact AR/EN button that stays in the header.
- Preference is stored under the key `an-locale`.
- Arabic applies `dir="rtl"`, IBM Plex Sans Arabic, and removes letter-spacing that would break Arabic script.
- Edit interface strings in `data/ui.ts`; edit content translations in `data/site.ts`.

### 5.3 Contact

In `data/site.ts`:

```ts
contact: {
  email: "",                 // add a real address to show "Send an email"
  whatsappPhone: "",         // international digits, e.g. "201234567890"
  whatsappUsername: "ahmednassar_officiall",
}
```

- The email button only renders when `email` is non-empty.
- WhatsApp uses `whatsappPhone` when provided; otherwise it falls back to the configured WhatsApp username link (`https://wa.me/<username>`).
- If neither direct method is available, the contact section falls back to LinkedIn instead of showing a dead button.

### 5.4 Images

**Portrait:** replace `public/profile/profile.jpg` (keep the filename) or update `profileImage` in `data/site.ts`. Recommended: square, at least 600×600, face centered, optimized JPG/WebP.

**Project screenshots:** place files in `public/projects/` and uncomment/set the `image` field:

```ts
image: "/projects/sitevault.webp",
```

Suggested names:

```
public/projects/sitevault.webp
public/projects/coaching.webp
public/projects/nh-properties.webp
public/projects/smart-irrigation.webp
public/projects/cellular-simulator.webp
public/projects/medical-marketing.webp
```

Use 16:10 images (e.g. 1600×1000) and optimized WebP/AVIF. Until then, the abstract placeholders render automatically — no 404s, no broken-image icons.

### 5.5 Site URL / SEO

Set the production URL once deployed:

```bash
# .env.local (local) or Vercel → Settings → Environment Variables
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

This powers the canonical URL, `sitemap.xml`, JSON-LD, and absolute social preview URLs. On Vercel, the deployment URL is also detected automatically when the variable is absent. Metadata is English by default; the visible page title and description update when Arabic is selected.

### 5.6 Certificates

Add a real verification link to show the Verify button:

```ts
verifyUrl: "https://coursera.org/verify/XXXXXXXX",
```

Leave it empty to hide the button. No credential IDs are invented.

### 5.7 Live previews and the mobile carousel

**Live previews.** When a project has a valid `liveUrl`, the card's visual area shows the real site:

- Lazy-loaded (`loading="lazy"`) so nothing downloads until the card approaches the viewport.
- Sandboxed with `allow-scripts allow-same-origin allow-forms`.
- `pointer-events-none` plus an overlay link, so taps open the site in a new tab instead of trapping the visitor inside the frame.
- A branded skeleton and a subtle legibility veil sit on top, and a green “Live site” badge marks it as real.
- If a site ever blocks framing (`X-Frame-Options` / CSP), the preview simply stays hidden behind the skeleton and the card still links out.

**Mobile carousel (below 768px).**

- Native horizontal scroll with `scroll-snap` — touch dragging works exactly as users expect.
- Ping-pong autoplay every 4.2s: moves forward to the last card, then back to the first.
- Autoplay pauses when the track is off-screen, when the tab is hidden, while the visitor drags/scrolls, and for 6.5s after any interaction.
- Arrow buttons, a pause/play toggle, and an `01 / 06` counter sit **above** the cards so they are visible immediately.
- Arrow direction is mirrored automatically in Arabic (RTL).
- Disabled entirely for `prefers-reduced-motion`, where manual scrolling and arrows remain available.

---

## 6. Deploy to Vercel

### Option A — GitHub + Vercel dashboard

1. Create a new repository on GitHub.
2. From the project folder:

   ```bash
   git init
   git add .
   git commit -m "Personal digital hub"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```

3. Open [vercel.com/new](https://vercel.com/new), import the repository.
4. Framework preset: **Next.js**. Build command: `npm run build`. Output: default.
5. Add `NEXT_PUBLIC_SITE_URL` with your final Vercel URL (you can add it after the first deploy).
6. Deploy. Use the free `*.vercel.app` subdomain initially.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

After the first deployment, set `NEXT_PUBLIC_SITE_URL` and redeploy so canonical and social URLs are absolute.

---

## 7. Build verification

Verified locally on **Next.js 15.5.29**:

```text
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Generating static pages (10/10)
```

Routes generated:

```
/                  Static
/_not-found        Static
/icon              Static
/apple-icon        Static
/opengraph-image   Static
/twitter-image     Static
/robots.txt        Static
/sitemap.xml       Static
```

Lighthouse on the production build:

| Profile | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Desktop | **100** | **100** | **100** | **100** |
| Mobile (emulated) | **89** | **100** | **100** | **100** |

Desktop LCP 0.8s · CLS 0.002 · TBT 0ms. Mobile LCP 3.4s · CLS 0 · TBT 160ms (the mobile score is dominated by the animation library and web fonts; content is still usable in ~1s).

> Note: this machine's Next.js SWC native binary is invalid, so the build falls back to the WASM compiler. The build still completes successfully; a clean `npm install` on Vercel uses the correct native binary.

---

## 8. Remaining placeholders / what you still need to provide

These are intentionally hidden or shown as safe placeholders until real data is supplied:

| Item | Where | Current behavior |
| --- | --- | --- |
| **Email address** | `data/site.ts` → `contact.email` | Email button hidden |
| **WhatsApp phone number** | `data/site.ts` → `contact.whatsappPhone` | Falls back to username link |
| **Project screenshots** (6) | `public/projects/*` + `image` fields | Live previews for the two live sites; abstract branded artwork for the rest |
| **Certificate verification URLs** | `data/site.ts` → `verifyUrl` | Verify buttons hidden |
| **Production domain** | `NEXT_PUBLIC_SITE_URL` | Vercel URL auto-detected |
| **GitHub profile URL** (optional) | `data/site.ts` → `socials` | Hidden until added |

No fake statistics, testimonials, client reviews, achievements, credential IDs, or invented screenshots are included.

---

## 9. Quality checklist

- [x] Single page, no internal routes
- [x] English default + Arabic toggle + RTL
- [x] Larger typography and comfortable line lengths
- [x] Responsive: 360 / 390 / 430 / 768 / 1024 / 1440 / 1920
- [x] Live in-card previews for `hossamcoach.fit` and `pmm360.com`
- [x] Mobile carousel with autoplay, arrows, pause/play, counter, touch drag
- [x] Floating WhatsApp button (fixed, RTL-aware)
- [x] Scroll progress, hero aurora/spotlight, marquee, reveals, tilt cards
- [x] Functional category filters
- [x] Copy-profile-link confirmation
- [x] Social, project, email, WhatsApp, certificate links conditionally rendered
- [x] Smooth scrolling, scroll-spy, back-to-top
- [x] Mobile menu with Escape/scroll-lock handling
- [x] SEO metadata, OG/Twitter images, favicon, robots, sitemap, JSON-LD
- [x] Reduced-motion support, keyboard focus, skip link
- [x] No horizontal overflow or broken image icons
- [x] Production build passes
