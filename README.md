# THERMODRAIN® Tanks & Vessels: website

Marketing site for THERMODRAIN Tanks & Vessels (a division of Thermoset Poly Products (I) Pvt. Ltd.).
Next.js App Router + TypeScript + Tailwind CSS v4, statically generated, with two API routes for the RFQ
and contact forms.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in the values. See `CONTENT-TODO.md` for everything the
client still has to confirm before launch.

## Where things live

| Path | What |
|---|---|
| `data/products.ts` | **Single source of truth** for the 12 product families, every reference table row and its photo, site work and solar/semiconductor sets. Product pages, the Projects gallery, the mega-menu and JSON-LD all read from it. |
| `data/site.ts` | Brand, contact details, markets, standards, vision/mission, about copy. |
| `data/image-meta.ts` | Generated (`npm run images:meta`): native size + blur placeholder for each image in `public/images`. Re-run after adding images. |
| `components/` | Header (mega-menu, mobile menu), Footer, RefSetBlock (photo grid + spec table + lightbox), ProjectsGallery (filter tabs), SetTabs, RfqForm, … |
| `app/enquiry/rfq`, `app/enquiry/contact` | Form handlers (not under `/api/`: Hostinger reserves that path): honeypot, rate limit, validation, optional S3 upload, email + auto-reply. |
| `lib/og.tsx` + `opengraph-image.tsx` files | 1200×630 social images built from each page's hero photo with the logo on a white strip. |

## Motion

All animation is CSS, defined in the "Motion" section at the end of `app/globals.css`, with
plain-language comments. It is switched off for `prefers-reduced-motion`.

- **Scroll reveal.** Add `data-reveal` to any element, or `data-reveal-stagger` to a parent so its
  children appear one after another. `components/RevealObserver.tsx` does the rest. Content stays
  visible when JavaScript is off.
- **Tabs.** `lib/use-indicator.ts` slides one underline between tabs. It is used by the Projects
  filter and by the sticky reference-set tabs on product pages (`components/SetTabs.tsx`). On the
  Projects page, filtered cards animate in with a stagger.
- **Menus, lightbox and hero.** The mega-menu, mobile menu and lightbox animate when they open, and
  photos cross-fade in the lightbox. The home hero has a short entrance animation; the headline only
  slides, so LCP is not delayed.

### Cursor and hover effects

These run only on desktops with a mouse, and not with reduced motion. The normal cursor stays visible.

- **Follower ring** (`components/CursorFX.tsx`): grows over links, hides over form fields and buttons.
  Over elements with `data-cursor="View"` (or "Open") it becomes a navy disc with that word.
- **Magnetic buttons:** add `data-magnetic` to make an element lean toward the pointer.
- **Parallax:** put a `.parallax-layer` inside a `data-parallax` box; the layer drifts against the
  mouse. Add the class `small` to the box for a gentler drift.
- **Buttons:** yellow fills in from the left on hover and the text turns navy (pure CSS, `.btn::before`).
- **Reading progress:** a yellow line under the header grows as you scroll.

## Forms

- RFQ attachments are limited to PDF, DWG, DXF, XLSX and JPG, up to 25 MB in total.
- If `S3_*` is set, files go to object storage and the email links to them. Otherwise they are
  attached to the email.
- In production without SMTP, the API returns 503 and asks the visitor to email
  info@thermodraintanksandvessels.com, so no enquiry is silently lost. `MAIL_LOG_ONLY=true` is for
  staging only.
- Serverless hosts limit request bodies (Vercel: 4.5 MB). For 25 MB uploads there, switch to
  presigned direct-to-S3 uploads, or host on a Node server.

## Analytics

Set `NEXT_PUBLIC_GA_ID` to enable GA4. These events are sent: `rfq_submit`, `click_phone`,
`click_whatsapp`, `click_email`, `download_brochure` and `contact_submit`.
