# Landing templates research (IRON-202)

Date: 2026-12-15. Feeds `docs/specs/IRON-202-six-templates.md`. Replaces the brand-scan-only process behind IRON-201 (`docs/research/2026-12-15-fitness-palettes.md`). Every claim has a URL. "Unverified" means the source was not opened or confirmed this session, or the sources disagree.

## 1. Colour of the year

| Source | 2026 pick | Hex | Status |
|---|---|---|---|
| Pantone | **Cloud Dancer, PANTONE 11-4201**, a lofty white; announced 2025-12-04; first white ever picked | `#F0EEE9` (RGB 240, 238, 233) | Name verified ([Pantone press release](https://www.pantone.com/uk/en-gb/articles/press-releases/pantone-announces-color-of-the-year-2026-cloud-dancer), [NPR](https://www.npr.org/2025/12/04/nx-s1-5632651/pantones-color-of-the-year-2026-white), [Dezeen](https://www.dezeen.com/2025/12/04/lofty-white-cloud-dancer-pantone-colour-of-the-year-2026/)). Hex from [W3Schools](https://www.w3schools.com/Colors/colors_2026.asp) and [RedShark News](https://www.redsharknews.com/pantone-color-of-the-year-2026-cloud-dancer?hs_amp=true); Pantone is an ink standard, so any screen hex is an approximation. |
| WGSN x Coloro | **Transformative Teal**, Coloro 092-37-14, a blue-green weighted to green | none confirmed | Name and code verified ([WGSN](https://www.wgsn.com/en/blogs/colour-year-2026-transformative-teal), [MR Mag](https://mr-mag.com/wgsn-and-coloro-announce-colour-of-the-year-2026-transformative-teal-and-the-key-colours-for-a-w-26-27)). Hex **unverified**: no source gave one; a Pantone 19-4517 TCX cross-reference appears only in a fragmentary PDF snippet. |

How brands use Cloud Dancer: as a calm, quiet base (backgrounds, packaging, interiors), not as an accent. Coverage frames it as a reset and "blank canvas" ([Designboom](https://www.designboom.com/design/pantone-cloud-dancer-color-year-2026-12-04-2025/), [The Dieline](https://thedieline.com/?p=547530), [Vistaprint](https://www.vistaprint.com/hub/pantone-color-of-the-year-2026/)). For a landing page, the consequence is that a page "led" by the colour of the year leads with **its background and its restraint**. The accent has to come from elsewhere, and we take Transformative Teal's direction (a deep blue-green), because two 2026 forecasts then back the page.

## 2. Workout app colour conventions

| App | Dominant palette | Hex | Source / status |
|---|---|---|---|
| Strava | white or black plus orange | `#FC4C02` (Pantone 1655 C) | [Mobbin](https://mobbin.com/colors/brand/strava), [designpieces](https://www.designpieces.com/palette/strava-color-palette-hex-and-rgb/); one outlier lists `#FC5200` |
| Whoop | black, white, data colours | `#000000` (brand guide), Mobbin `#0B0B0B` | [Whoop brand guidelines PDF](https://developer.whoop.com/assets/files/WHOOP%20-%20Brand%20&%20Design%20Guidelines-bdea3554e94b4ea09e68695b1e8dc8e7.pdf), [Mobbin](https://mobbin.com/colors/brand/whoop) |
| Fitbod | charcoal, white, coral | `#313131`, `#FFFFFF`, `#F26A5E` | [Mobbin](https://mobbin.com/colors/brand/fitbod) |
| Nike Training Club | black and white, volt highlight | not found | unverified |
| Hevy | white or dark UI, blue accent | not found | unverified |
| Strong | white UI, blue accent | not found | unverified |
| Freeletics | black and white photography-led | not found | unverified |
| Peloton | black, white, red | not found | unverified |
| Apple Fitness | black, with neon ring colours (red, green, cyan) | not found | unverified |
| Gymshark Training | black and white | not found | unverified |
| Future | black, photography-led | not found | unverified |
| Trainerize, TrueCoach | light SaaS UI, blue accent | not found | unverified |
| MFIT Personal, Tecnofit | light UI, MFIT green and orange tones, Tecnofit blue | not found | unverified; compare the vault note `2026-08-30 - Analise competitiva MFIt` |

The pattern, with three verified data points (Strava, Whoop, Fitbod) and the rest unverified: **a black or white neutral base, with one hot accent** (orange, red, coral). Why it dominates:

- Photography and video carry the energy, so the chrome stays neutral to avoid fighting the footage.
- In a workout, the screen is read at arm's length, sweaty and mid-set. Maximum contrast (black and white) is legible, and one accent marks the only tappable or "live" thing.
- Dark UI is the default in tracking apps (Whoop, Apple Fitness): it is used in dim gyms and before sunrise, and saturated progress colours glow on it.

What keeps users engaged (design pattern, not measured here; **unverified** as causal):

- **Colour for progress only.** Accent appears on streaks, PRs and completed sets, so it keeps meaning. If everything is orange, nothing is.
- **Avoid fatigue.** Neutral surfaces, with saturated colour under about 10 % of the screen. There are no full-screen gradients behind data.
- **Dark mode available** for the student app, while the trainer panel stays light (desk work).

Template T3 takes this slot.

## 3. Awwwards: gym, fitness and wellness

| Site | Award | Palette (Awwwards listing) | Type | Layout signature | Motion signature |
|---|---|---|---|---|---|
| [Gymbox](https://www.awwwards.com/sites/gymbox) (gymbox.com) | SOTD 2018-05-27, 7.28 | `#000000`, `#FFFFFF`, `#ECD06F` | not listed | big background photography, full-bleed | "Outlined Typography Menu", "Floating Video Scroll" |
| [Fuoripista](https://www.awwwards.com/sites/fuoripista) (fuoripista.it) | SOTD 2020-09-14, 7.47 | listed as `#000`, `#FFF`, `#ECD06F`, which is identical to Gymbox, so **unverified** (the scraper may have mixed them) | not listed | **horizontal layout**, minimal, overlay menu | GSAP transitions, horizontal product scroll |
| [Fitonist](https://www.awwwards.com/sites/fitonist) (fitonist-app.webflow.io) | SOTD 2024-08-25, 7.31 | `#000000`, `#C8ACF0` (lilac) | not listed | app promo, phone-led | preloader, scroll animation, stat widgets |
| [Phive Health & Fitness Clubs](https://www.awwwards.com/sites/phive-health-fitness-clubs) (phive.pt) | SOTD 2016-03-13, 7.55 | `#987654`, `#DF6C4F`, `#9C9C9C` | not listed | fullscreen, clean | fullscreen animated sections, sound |
| [La Huella Workout Club](https://www.awwwards.com/sites/la-huella-workout-club) (lahuella.club) | Nominee 2025-10-07 | not listed | not listed; tagged Typography | club pages, video player, rates, testimonials | GSAP, fluid transitions, storytelling |
| [SPlan](https://www.awwwards.com/sites/splan) (splanfitness.com.br, Brazilian) | Nominee 2025-11-12 | not listed | not listed | big background video, product comparison | parallax, flip scroll, video carousel, hover effects (Framer) |
| [Fitbody](https://www.awwwards.com/sites/fitbody) (fitbody.nl) | Nominee 2025-04-28 | not listed | not listed | trainers, approach, registration | video sections |

Takeaways for the editorial slot (T5): Gymbox gives the black, white and gold palette plus outlined type; Fuoripista gives the horizontal track; Fitonist gives proof that black plus one pastel wins SOTD for an app promo. Fonts are not listed on any of the pages, so the type in T5 is our choice, not a copy.

## 4. Fitfolio

**Not found as a product, template or app.** Searches on Framer Marketplace, Dribbble, Behance, the App Store and the open web returned no "Fitfolio" template or brand. The only exact match is a student [GitHub repo](https://github.com/Divzzz20/FitFolio) (a fitness website project), which has no design system worth copying. Dribbble search returned an empty page. The nearest real matches are the Framer fitness templates [Fitly](https://www.framer.com/marketplace/templates/fitly/) (dark, video hero, for personal trainers), [FitLab](https://www.framer.com/marketplace/templates/fitlab/), [Fitframe](https://www.framer.com/marketplace/templates/fitframe/), [Fitpro](https://www.framer.com/marketplace/templates/fitpro/) and [Fitnex](https://www.framer.com/marketplace/templates/fitnex). Their palettes were not opened, so they are **unverified**.

Working interpretation, to be confirmed with the owner: "Fitfolio" means a **fitness portfolio**, a trainer-first site where the coach's face, results and programs lead, in the style of the Framer trainer templates. The palette and type in T4 are therefore **ours, not Fitfolio's**, and the spec says so. If the owner sends a link, only the T4 tokens change.

## 5. Lead generation for a dual audience (trainer and student)

The evidence is practitioner opinion, not controlled studies.

- **Lead with one primary audience and give the other its own path.** Weighting both equally is the common mistake. Branch only where their questions diverge, and keep the headline on the shared problem, because a headline naming both reads like a list ([pravinkumar.co](https://www.pravinkumar.co/blog/designing-one-page-for-two-different-buyers-2026), [Tomasz Tunguz](https://www.tomtunguz.com/marketing-to-two-different-people-at-the-same-time/index.md)).
- **Show two CTAs of different weight in one row** (primary and secondary) rather than forcing a choice screen ([Salesforce](https://www.salesforce.com/ca/blog/the-differences-between-ctas-in-b2b-and-b2c-marketing/)). Treat the split as something to test ([HubSpot](https://blog.hubspot.com/marketing/landing-page-split-testing)).
- **Applied to IronForge.** The coach is the buyer. However, launch traffic comes from a trainer's Instagram with 200+ students, so most first visitors are probably students (**unverified**, an inference). So: the hero shows "Sou personal" as primary and "Sou aluno" as secondary, at equal size on T6 (the Instagram template). The student path is a short waitlist, plus a share line that turns the student into a channel to their own coach (B2B2C loop).
- **Creator-led social proof.** The founder trainer, his student count and a real quote, in the hero proof row. Do not claim a personal name or number without the owner's OK (rule in `docs/decisions/2026-12-15-lead-capture.md`). Instagram-native proof means story-style cards and handles, not logos.
- **Referral without backend.** A `wa.me/?text=` link plus an Instagram-friendly copy line ("Mande para o seu personal"). This is a plain anchor with zero JS. A tracked referral code is cut until the API stores it.
- **Honest urgency.** "Preço fundador travado para os 100 primeiros" (an existing decision). There is no fake countdown and no remaining-seat counter until the API returns a real count. Trials are already "no card" market-wide (lead-capture decision, §Evidence).

## 6. Icons (inline SVG, no runtime)

| Set | Styles | Licence | Source / status |
|---|---|---|---|
| Lucide | outline, 24 px grid, adjustable stroke | ISC | [repo](https://github.com/lucide-icons/lucide); licence from the repo LICENSE as known, **not re-opened this session** |
| Phosphor | thin, light, regular, bold, fill, duotone | MIT | [repo](https://github.com/phosphor-icons/core); same caveat |
| Tabler | outline (2 px), filled | MIT | [repo](https://github.com/tabler/tabler-icons); same caveat |
| Iconoir | outline (1.5 px), some solid | MIT | [repo](https://github.com/iconoir-icons/iconoir); same caveat |

The rule: copy the SVG path into the component and keep the licence notice in `assets/icons/LICENSES.md`. There is no npm icon package. No open set here is hand-drawn, so that style is cut.

## 7. Motion support (`animation-timeline`)

Chrome and Edge 115+ and Safari 26 support scroll-driven animations ([WebKit guide](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/), [caniuse](https://caniuse.com/wf-scroll-driven-animations)). Firefox: one report says it is on by default in Firefox 159 ([InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)), but caniuse snapshots disagree, so this is **unverified**. Everything therefore sits inside `@supports (animation-timeline: view())`, and the static page is the baseline.
