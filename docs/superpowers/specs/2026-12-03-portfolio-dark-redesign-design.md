# Portfolio dark redesign: design

Date: 2026-12-03
Site: https://krishnasanjay21.github.io/ (repo `krishnasanjay21/krishnasanjay21.github.io`, GitHub Pages, deploys from `main`)

## Intent and the why

Krishna wants the portfolio to feel professional and premium, so that anyone who opens it (recruiters skimming for 30 seconds, hiring managers, engineers reading a case study before an interview) comes away thinking "this person is serious." He is job-hunting for data and ML roles after finishing his M.S. (May 2026), so the site mostly does its work inside applications and LinkedIn messages.

Today's site looks like a common developer-portfolio template (monospace eyebrows, outlined tag pills, blue accent, light/dark toggle) and is very long: about 10,500px on desktop and 17,400px on a phone, with seven "featured" projects, twelve case studies and an extra repository list all weighted equally.

## Goals

- First screen tells any visitor who he is, what he does, and shows proof (numbers) within seconds.
- A calm, confident, dark "modern developer tool" look (direction B, chosen by Krishna from three mockups; see Approaches → Visual direction).
- Fewer, stronger featured projects; everything else still reachable but compact.
- Case-study pages share the same look so clicking through feels like one site.
- Fast and polished on phones as well as laptops.

## Non-goals

- No new content or new projects in this pass (content stays as it is on the live site after the 2026-12-03 résumé sync).
- No blog, CMS, analytics, contact form, or custom domain.
- No light mode.

## Anti-goals (would be a failure even if it works)

- Any spending: no paid fonts, templates, hosting, domain, or services. Krishna asked for zero cost.
- Flashy or gimmicky motion (parallax, cursor effects, typewriter text, glowing neon, purple gradients). It should read as restrained, not "look at my animations."
- Breaking existing URLs that are on his résumé, LinkedIn or applications: `/`, `/portfolio/` (redirect), `/projects/*.html`, `/assets/documents/Krishna_Sanjay_Vaddi_Data_ML_Resume.pdf`.
- Claims beyond the evidence. Every number on the page must already appear on the current site or the Oct 2026 résumé.
- Keeping the old template's tells: monospace uppercase eyebrows, "01/02/03" numbering, a coloured word in the headline, rows of outlined tag pills.

## Constraints

- Hosting: GitHub Pages, static files, no build step. Plain HTML, one shared CSS file, one small JS file.
- Fonts: Google Fonts only (free). Direction B uses Inter Tight for headings and body; a monospace font only if needed for code snippets in case studies.
- Dark only. Set `color-scheme: dark` and a dark `theme-color`. Remove the theme toggle and its localStorage logic.
- Accessibility kept at least at today's level: skip link, keyboard-operable mobile menu with Escape, visible focus, `prefers-reduced-motion` respected, semantic headings and landmarks, WCAG AA contrast on the dark ground.
- No layout breakage at 360px wide.

## Approaches considered

### Build approach

1. **Restyle in place**: keep the current HTML, rewrite the 2,190-line `custom.css`. Fastest, but that stylesheet and markup are built around the old template look and light/dark theming; the old feel would leak through.
2. **Fresh design, same simple stack (chosen)**: new homepage and one new shared stylesheet written from scratch in plain HTML/CSS; real content moved across; the 12 case-study pages converted to the new style. Clean result, no tooling, all URLs preserved. More work up front.
3. **Site framework (Astro + GitHub Action)**: reusable components, nice for many future case studies, but adds a build step and tooling to maintain for a hand-edited portfolio.

Krishna chose option 2.

### Visual direction

Three hero mockups with his real content were shown (artifact "Portfolio design directions"): A quiet white/black, B dark and technical, C editorial serif. **Krishna chose B.** The exact mockup he picked from is saved at `docs/superpowers/specs/assets/2026-12-03-design-directions.html` (section "B · Dark and technical", including its 640px stacking rules) with a screenshot beside it. Treat B as the target for the hero: name line with small round photo, large headline with white→grey fade, one-line summary, side panel of three proof numbers, and a wide featured-project card with image left and text right.

### Theme

Dark only (Krishna's choice). Light mode would double the design work for little gain.

## The design (as decided)

### Look (direction B)

- Ground near-black (around `#0b0b0d`) with a very faint 56px grid on the hero area; raised surfaces slightly lighter (around `#111114`) with hairline borders (around `#26262b`).
- Headlines in white with a subtle top-to-bottom white→grey fade; body text light grey; one soft blue accent (around `#7aa2ff`) used sparingly for small labels and links.
- Generous spacing, large confident headline, small round photo beside his name in the hero (as in the mockup).
- Motion: sections fade/rise in gently once on scroll; cards lift slightly on hover. All motion off under `prefers-reduced-motion`.

### Homepage structure

```
nav: Krishna Vaddi · Work · Experience · Research · [Get in touch]
hero: small round photo + "Krishna Sanjay Vaddi · Data & ML engineer"
      headline · one-line summary · actions (See work, Résumé, GitHub)
      side panel: 3 proof numbers (1.07M retail rows · 5,411 hospitals · 2 papers)
Featured work: 4 large project cards with clean images
More work: one compact list of the remaining projects
Experience timeline + education
Skills (short) · Publications
Contact: email, LinkedIn, GitHub, résumé
footer
```

- Location line stays "Noblesville, Indiana · Open to data and ML roles" (somewhere in hero or contact).
- Featured four (Claude's proposal, not objected to): Restaurant Operations Data Platform, ERPNext Order-to-Cash Governance, Manufacturing Quality Control Tower, TaxiBot.
- "More work" lists every other project currently on the site, each linking to its case study or repo; duplicates in the current "Additional repositories" list (CMS, Airline appear twice today) are removed.

### Résumé link (Claude's call)

Every page (homepage and all case studies) links `assets/documents/Krishna_Sanjay_Vaddi_Data_ML_Resume.pdf`, the October 2026 résumé. Case-study pages currently link `Krishna_Sanjay_Vaddi_ML_Engineer_Resume.pdf`, which is outdated (old GPA, POWO shown as "Present"); stop linking it. Whether that file is deleted is a separate decision for Krishna; leave it in place for this project.

### Featured cards without case studies (Claude's call)

Restaurant Operations and ERPNext have no case-study page; their featured cards link to their GitHub repositories. Manufacturing Quality Control Tower and TaxiBot link to their case studies (TaxiBot also to its live demo).

### Proof numbers

Hero panel shows 1.07M retail rows, 5,411 hospitals, 2 peer-reviewed papers (as in mockup B). The 924K manufacturing figure moves to that project's featured card.

### Case-study pages

All 12 pages under `/projects/` are converted to the new shared stylesheet and header/footer, keeping their content, URLs, meta tags and structured data.

## Left to the builder

- Exact colour values, type scale and spacing, within the direction above.
- How project images are made clean: e.g. framing existing screenshots in a dark browser-style frame, cropping to a consistent aspect ratio, or using the existing SVG diagrams. Must use only existing repo images or images generated from them; no stock.
- Order and presentation of the "More work" list.
- Whether the project category filter survives (it may be unnecessary with only four featured cards).
- Updating `og-portfolio.png` social preview to match the new look (nice to have).
- How to verify: screenshots at 1440, 768 and 390 widths; no horizontal scroll at 360; no console errors; all old URLs still resolve.
