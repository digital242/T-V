# Content to confirm before launch

Everything on the site comes from the website brief. The items below are flagged in the brief as
`[CONFIRM]` or `[CHECK]`, or are placeholders the client must supply. Nothing here has been invented.

## [CONFIRM] Company facts

| Item | Where it appears | Note |
|---|---|---|
| Heritage year, "Fighting corrosion since [CONFIRM: year]" | About page, under the H1 (`app/about/page.tsx`) | THERMODRAIN was founded in 1993; the original process-equipment brochure says 1967. Replace the placeholder once confirmed. |
| Process-equipment facts: 500+ skilled and DVS-certified staff, 64,000 m² manufacturing facility, supplies to 39 countries | Not published | Confirm whether these belong to this business. If yes, add them to `aboutFacts` in `data/site.ts`. `about_world-map-supplies.jpg` is held back for the same reason. |
| DVS and WRAS certificates held in the current company name | Footer, Engineering page, home credentials strip | Confirm before publishing. |
| Brochure PDF | Header utility bar, mobile menu, footer → `/downloads/thermodrain-process-systems-capabilities.pdf` | File not supplied. Add it to `public/downloads/`. |
| Production domain | `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, JSON-LD, OG) | Placeholder default in `data/site.ts`. |
| Google Analytics 4 measurement ID | `NEXT_PUBLIC_GA_ID` | Analytics are off until set. |
| SMTP account for RFQ / contact emails | `SMTP_*`, `MAIL_FROM` env vars | Production refuses submissions (with a message to email directly) until SMTP is configured. |
| Object storage for RFQ attachments (optional) | `S3_*` env vars | Without it, files are attached to the notification email. |

## [CHECK] Probable typos in the reference data

These are published exactly as written in the source. Each one is marked with a `check` note in `data/products.ts`.

| Product | Row | As written | Probably |
|---|---|---|---|
| Tower & internals | 9, Liquid distributor | 3000 mm Dia / 120′ Dia | 9.8′ Dia |
| Pipe and fittings | 4, Pipe & fittings | 150 mm x 5000 m / 6″ x 16.4′ | 5000 mm |
| Pipe and fittings | 5, Pipe & fittings | 200 mm x 6000 m / 8″ x 19.7′ | 6000 mm |
| Ducting | 3, Duct | 200 mm Dia x 20000 mm L / 8′ Dia x 200 ft L | 8″ Dia x 65.6′ L |
| Ducting | 6, Duct | 200 mm Dia x 20000 mm L / 8′ Dia x 200 ft L | 8″ Dia x 65.6′ L |

## Other gaps in the source data (shown as "—")

- Storage tanks, chlorate set: rows 1 (Chlorate decomposite tank) and 6 (Catholyte blowdown tank) have no MOC.
- Fluoropolymer lining, row 1: specification text "Fresh Acid: 50 m³ / 13208.6 US Gallon x 1 No. FRVE. Pickled" reads as truncated.
- Fluoropolymer coatings, row 3: MOC "1000 PFA coated" is missing a unit (microns?).
- Several rows have no specification or MOC in the source (gratings, site work, solar & semiconductor, some vessels and mixer settlers).

## Copy written for navigation (not claims)

Short headings and UI copy that are not in the brief: "Product families", "Reference installations",
"Related products", "What to include" (RFQ checklist), form labels and messages, the RFQ / contact
auto-reply text, and the 404 page. Review the wording.
