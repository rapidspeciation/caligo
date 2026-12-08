# Design

## Source of truth

- Status: Active
- Last refreshed: 2026-08-06
- Primary product surfaces: bilingual public website at `/en/` and `/es/`
- Evidence reviewed: `README.md`, `src/styles/tokens.css`, `src/styles/global.css`, `src/components/pages/HomePage.astro`, `src/components/HeroMedia.astro`, `src/components/MediaCandidateViewer.astro`, `refs/plan-mejora/04_DIRECCION_VISUAL.md`, and desktop/mobile screenshots supplied during review

## Brand

- Personality: scientifically rigorous, regional, collaborative, confident, and visually grounded in living specimens
- Trust signals: named sources, image credits, clear evidence status, real institutional context, and consistent bilingual presentation
- Avoid: generic technology styling, decorative scientific notation, invented claims, weak caveats, heavy shadows, glow, and text placed over biologically important image detail

## Product goals

- Goals: invite researchers and institutions to understand, trust, and join Caligo
- Non-goals: present unapproved governance as final, imply commitments that do not exist, or turn the site into a publication database
- Success signals: users can understand the initiative, proposed pilot projects, selected scientific questions, leadership, and participation routes without losing source context

## Personas and jobs

- Primary personas: Lepidoptera researchers, taxonomists, genomic facilities, students, funders, collection staff, and potential collaborators
- User jobs: understand the scientific case, inspect proposed work, assess credibility, find collaborators, and join the network
- Key contexts of use: desktop research environments, narrow desktop windows, tablets, and mobile phones in English or Spanish

## Information architecture

- Primary navigation: Home, Science, Pilot projects, About, Participate
- Core routes/screens: `/`, `/science`, `/projects`, `/about`, and `/participate`
- Content hierarchy: Home presents the initiative thesis, priorities, four selected published findings linked to proposed work, and current activity; About explains the name, workflow, principles, leadership, facilities, and wider network context; Science, Pilot projects, and Participate carry their named tasks

## Design principles

- Let biological evidence lead: specimen imagery and scientific diagrams carry meaning, not decoration
- Keep provenance visible: sources, credits, licences, and proposal status remain readable
- Separate content territories: image focal subjects, copy, controls, and attribution must not compete for the same space
- Preserve bilingual parity: English and Spanish use the same hierarchy and equivalent layout quality
- Remove ornamental repetition: navigation already supplies page context, so a page label must not repeat the H1; complete content modules belong on one canonical page
- Make every paragraph earn its place by stating a result, mechanism, question, evidence requirement, or action
- Keep card metadata subordinate: concise image details may collapse when the scientific question and next actions are the primary task
- Tradeoff: preserve a clear subject/copy boundary before maximizing image area or headline width

## Visual language

- Color: Caligo’s warm neutral palette with a burnt-orange accent; hero copy uses fixed ivory on a matte near-black field
- Brand emblem: the extracted mark is transparent on light surfaces; dark mode supplies the logo’s original ivory matte so its negative-space wing markings keep the same colour in both modes; that ivory tile is a badge, with radius-scale corners (`--radius` in the header, `--radius-lg` in the footer) and a 1 px `--hairline` border
- Social previews: use the dedicated 1200 x 630 text-free share card, with the complete emblem centred inside a square crop-safe area; never rely on a favicon, touch icon, or full logo lockup as a platform fallback
- Typography: Space Grotesk for display, Inter for prose and UI, JetBrains Mono for spaced uppercase labels, DNA bases, instrument chips and numbered indexes; dates, places, photo credits and citations are prose and use Inter. Shared editorial roles in `global.css` define one cross-page hierarchy: heading (`--step-2`), lead and body (`--step-0`), metadata (`--step--1`), and uppercase labels (`--step--2`). Page components own layout and emphasis, not independent type scales. Home editorial sections remain an intentional restrained local exception so ordinary laptop viewports do not feel browser-zoomed.
- Spacing/layout rhythm: wide specimen-plate compositions followed by restrained content sections
- Shape/radius/elevation: hairlines, small radii, and minimal elevation
- Motion: user-controlled only when sequence matters; final-state comparison diagrams remain static; no generic entrance animation
- Imagery/iconography: credited documentary imagery and code-native diagrams; icons must encode a recognizable concept or action, not merely repeat a type already established by the surrounding heading and content

## Components

- Existing components to reuse: `Base`, `Header`, `HeroMedia`, `CommunityStats`, `PrincipleGrid`, `MediaCandidateViewer`, and shared CTA/button styles
- New/changed components: Home includes a compact three-priority grid, four evidence-to-pilot cards, and a restrained recent/upcoming activity timeline; About presents principles as an open numbered editorial index, retains profile cards for people, keeps the six-step specimen-to-shared-evidence workflow, and consolidates leadership, facilities, and external context under one Caligo network section; Participate includes a concise participation-outcomes list; Home research cards use the compact `MediaCandidateViewer` disclosure so image provenance remains available without competing with the scientific hook; Science pairs Caligo concept diagrams with the corresponding published figures, side by side only when both remain legible; the Home hero may change its internal CSS geometry without creating a parallel hero component; Header and Footer share the transparent, text-free emblem, and the Header uses a responsive brand lockup
- Variants and states: desktop split composition; mobile stacked composition; light/dark page modes do not alter hero contrast
- Token/component ownership: global tokens remain in `src/styles/tokens.css`; reusable editorial type roles remain in `src/styles/global.css`; page-specific CSS owns geometry, spacing exceptions, and accents; hero geometry stays in `HomePage.astro`

## Accessibility

- Target standard: WCAG 2.2 AA
- Keyboard/focus behavior: every CTA, source link, image selector, and image-details disclosure remains keyboard reachable with visible focus
- Contrast/readability: hero text uses the photograph’s naturally dark right side, never the butterfly’s head or eye; no overlay, filter, clipping edge, or added panel may alter the specimen
- Screen-reader semantics: one page `h1`, meaningful photo alternative text, and visible attribution
- Reduced motion and sensory considerations: the hero remains static; explanatory motion respects `prefers-reduced-motion`

## Responsive behavior

- Supported breakpoints/devices: approximately 390 px mobile through wide desktop; the critical narrow-desktop boundary is immediately above 60 rem
- Desktop layout above 60 rem: the landscape photograph remains full bleed at its original brightness and composition; copy occupies a stable right-side column over the image’s own dark field, and hero height follows the photograph’s ratio until its wide-screen cap
- Mobile layout at or below 60 rem: the same landscape composition appears first at its intrinsic aspect ratio, followed by a dedicated dark copy field; no alternate crop, overlay, or copy obscures the specimen
- Header lockup: on desktop, the descriptor sits to the right of “Caligo” to keep the sticky header shallow; below the desktop-navigation breakpoint it stacks beneath the name, and at the narrowest mobile width it may be hidden to preserve room for controls
- Intermediate widths: title, body, actions, and attribution may wrap or increase hero height, but they must not cross into the specimen territory
- Validation widths: 390, 960, 961, 1024, 1280, 1440, and 1920 CSS pixels
- Touch/hover differences: full-width mobile CTAs; hover styling is supplemental and never the only state cue

## Interaction states

- Loading: eager hero image with intrinsic dimensions to limit layout shift
- Empty: missing canonical hero media fails at build time
- Error: broken or absent factual media records must not silently render placeholder claims
- Success: primary and secondary hero actions remain visually distinct
- Disabled: not applicable to the static hero
- Offline/slow network: responsive image sources and static copy preserve the page structure

## Content voice

- Tone: direct, concise, scientifically literate, and inviting
- Terminology: use “pilot project” in English and “proyecto piloto” in Spanish
- Microcopy rules: no internal editorial language, no defensive disclaimers that weaken the public presentation, and no facts without a documented source; distinguish current capacity from aspirational outcomes without presenting either as a guarantee
- Scientific copy: prefer a measured result or named biological mechanism over metaphors about genomes as maps, blueprints, instructions, or books

## Implementation constraints

- Framework/styling system: Astro, plain CSS, and vanilla JavaScript
- Design-token constraints: use existing variables unless a cross-site token is genuinely required
- Performance constraints: no new dependencies and no additional hero asset unless the current responsive sources cannot satisfy the composition
- Compatibility constraints: modern evergreen browsers and CSS without DOM/focus reordering
- Test/screenshot expectations: automated geometry contracts plus browser review in EN/ES at wide desktop, narrow desktop, and 390 px mobile

## Open questions

- None currently block the responsive hero contract.

## Homepage and participation update, 7 September 2026

The homepage uses the accepted shorter bilingual headline and serif accents, a wider desktop copy column, and mobile gutters on a black background matching the photograph. Statistics use framed cards and desktop icons. Research cards combine topic labels with light framing. Introductory and priority body text share a size and line height; the desktop introduction uses a narrow column gap and divider. Registration and community actions lead the Join page and appear directly on Home alongside copyable email. The original concept diagram and timed Play/Replay behavior are preserved. See `docs/design-experiment.md` for the final design and validation commands.

## September Science review

Use a single meaningful heading rather than an eyebrow repeating it. Training copy follows its heading in one reading column. Show the 1,000 target once across its number and heading. External web links open new tabs; external action icons differ from internal horizontal arrows. Science questions use single photographs and omit the chromosome concept diagram and duplicate Rueda figure, per the user's latest review.

Pilot project cards also use one photograph. About omits the goals/principles/network eyebrow labels and repeated supplied-photo captions, and keeps the leadership heading close to its parent section heading. The visible etymology source link is omitted at the user's request; provenance remains in source data.

## September layout polish

Home question cards align with the page container, use plain "1. Topic" labels, and name each link's destination ("Science: …", "Pilot project: …"). Every single-image viewer (Home, Science, Pilot projects) keeps its caption and credit behind an (i) button on the image corner. The Colombia call shows a live countdown chip (`DeadlineChip`) on Home, Funding and Pilot projects, plus a dismissible site-wide banner that disappears after the deadline. Half-empty two-column sections now pair their text with related content: the funding call beside the pilot introduction, training events beside "Learn by analysing together", and the goals and name essays side by side on About. Pilot-project reasons use Lucide icons (ISC). Each pilot shows its question, proposal and leads, with published background, resources and sources in one shared disclosure that opens automatically when linked by hash. Published figures open in a shared lightbox (`FigureLightbox`). Leadership portraits share one crop anchor and a light warm grade.

## Network map, 30 September 2026

A Home section, `NetworkMap`, places the eight partner facilities and two network events on a static Natural Earth map generated by `scripts/build-network-map.py`; the numbered list and map highlight each other on hover and focus, and the list carries every fact without JavaScript. Facility cities are the institutions' main campuses, except the Peru facility, placed at the Alliance for a Sustainable Amazon's Finca Las Piedras field lab near Puerto Maldonado. The map is static: no entrance animation, no glow.

November 2026: on desktop the map column is as wide as a map whose height, with the legend, fits the viewport, and the figure sticks under the header while the lists scroll, so map and legend are seen together from 1280 x 720 up. The lists read facilities, countries with members, then meetings. Member countries are rows like the other lists, in two or three short columns, each with the map's blue dot; a country outside the map's frame has a hollow dot and a key line says so. Hovering a row picks out its dot.

## Data-tier diagrams, October 2026

Science adds "Three tiers of genomic data" from Nicol's vision document, after "What is a reference genome?". Each tier has a small didactic SVG diagram (`TierDiagram`): a barcode matched row by row against a reference library until it identifies *H. cydno*; short reads from two populations aligning to a reference with one differing site highlighted; fragments assembling into 21 chromosome-length sequences. Each plays whenever it comes back into view, ends on a lasting final state, offers Replay, and shows only the final state under reduced motion or without JavaScript. Home is unchanged. The network map shows facilities and events without connecting lines, because the lines implied collaborations that are not documented. The 404 page shows a moth circling a lamp.

## Playful data cards, October 2026 (variant `insp/cards`)

Borrowed from codex-resets.com, with PostHog and Gumroad as the tasteful limit: cream paper, ink outlines, hard offset shadows, pastel fills, one yellow highlighter per page, and short factual footnotes with a light human touch. The reading is a collection drawer: each card is a specimen label on cream paper.

- Tokens (`tokens.css`, by mode, shared by every palette): `--ink-line`, `--ink-shadow`, `--card`, `--on-pastel`, `--marker` and four pastels taken from Neotropical wings. Sun (*Heliconius* yellow band) is the highlighter. Leaf (*Passiflora*) marks places and facilities. Sky (*Morpho*) marks countries and upcoming events. Rose (*Heliconius* red, softened toward the logo orange) marks pilot projects and the funding call. Caligo light now uses the cream `#FCF6EA` and the label paper `#FFFDF7`. In dark mode, cards keep a cream outline, the shadow is a dim offset print (`#4A4038`) because black would vanish on charcoal, and pastels darken to mid tones with ink text.
- Shared classes (`global.css`): `.ink-card` with tones `--sun/--leaf/--sky/--rose`. A pastel card switches every text, link and line role to ink. `--flat` drops the shadow. `.chip` is the ink pill, and `.chip--done` is the dashed pill for something that has ended. `.marker` is the highlighter. Buttons share the outline and sink into their shadow when pressed.
- The rule: an outline means a card. A hard shadow means data or something you can press. People and notes are outlined only. Lists such as priorities, principles and ways to contribute keep their hairlines. Photographs get at most a thin ink frame and never a shadow. The hero is unchanged.
- Motion: the highlighter draws once, left to right, the first time it enters the view. Buttons and linked cards press in. Nothing else moves. With reduced motion or without JavaScript, the highlighter is already drawn.
- Home: the stats row is four data cards. Members stay on cream with the highlighter. Facilities are leaf, countries sky and pilot projects rose. Each card has one footnote from the data ("In 6 countries, from Panama to Chile", "Plus 11 outside the region"). Label, number and footnote share subgrid rows, so the numbers line up. "Caligo in action" is now chronological, and each card shows how long ago or how soon it is in the visitor's calendar (`WhenChip`, `Intl.RelativeTimeFormat`, EN/ES).
- Funding call: the deadline chip is a sun pill while the call is open. Once it closes, it becomes a dashed "Closed 9 days ago" pill. The closed note now points to the planned Ecuador call instead of repeating the date.
- Join: the three routes are filled cards with stamped step numbers. Since November 2026 filled cards take their pastel by position, like the outlines (`.ink-card--fill`: sun, leaf, sky, rose), so the Home stats keep sun, leaf, sky, rose; on Participate the Discord card is pinned to sky with `data-tone="sky"` (the owner dislikes it in green, 5 November 2026) and Committees to leaf, so Join reads sun, sky, leaf; only a lone card that stands for something (the rose funding call) names its pastel. Language pills use the same chips.
- Pilot projects: the funding callout is rose, each pilot project is a card, the taxon is a rose chip, and the background disclosure is an ink button.
- Science: the "1,000" goal carries the highlighter. Tier and publication cards are ink cards, and the training events use the same when-chips as Home.
- About: the facility table sits in an ink frame with a leaf caption bar and one tag per instrument. The total row is gone because the paragraph above already states it.
- Not done on purpose: no tilted cards (edges must align), no dotted textures, no rounded display font, no new copy beyond footnotes drawn from existing data.
## Interactive explainers, October 2026

Inspired by Bartosz Ciechanowski (a sentence sets up one control; the figure itself shows the answer), Distill (a line that says what the reader now sees) and Explorable Explanations (direct manipulation). Each explainer teaches one idea, and the test is that a reader gets it in under ten seconds.

Shared rules, for `TierDiagram` and `FissionExplainer`:

- One panel layout (`.explorable-*` in `global.css`): a prompt phrased as a question, one native control, one result line with a reserved height (two lines; four to five in the fission explainer depending on width), and a round Replay button at the right of the prompt (in the fission explainer, stacked under the karyotype on narrow screens, it sits on the panel's dashed divider so the prompt has the full width). Nothing changes height when the reader interacts.
- The autoplay drives the figure's own control, so the reader sees which control caused the change. It plays each time the figure scrolls back into view until the reader touches a control; from then on the figure stays as they left it. Replay restores the default and plays again.
- After the autoplay, one ring spreads once from the control ("your turn"). It never repeats.
- Small rewards, once each: the butterfly flaps when it is identified or its genome is complete; the chromosomes pop when the last gap closes. No loops, no confetti, no sound.
- Controls wear the cards look: an ink-outlined track, a marker-yellow thumb or pill with a hard shadow that sinks when pressed. Figure colours stay at full strength in both modes; nothing is dimmed to show state.
- Shape, letters and symbols carry every difference as well as colour. Controls are native inputs with labels, results are `<output>` elements, and each slider's `aria-valuetext` repeats the result. The control comes before Replay in the tab order.
- Without JavaScript the controls are hidden and the final state is shown. Under reduced motion there is no autoplay, cue or reward, but the controls still work.

The four explainers:

- Tier 1, barcode. Prompt: "Which species is this butterfly?" Control: a "Try another butterfly" button that cycles through four unknown specimens. The comparison frame visits every library row, ticks the bases that differ, and settles on the row with none. The idea: the same method names any specimen. A note in the figure says that 16 of about 650 bases (COI gene) are shown.
- Tier 2, resequencing. Prompt: "Where do the two populations differ?" Control: a five-stop slider (or a tap or drag along the reads). Each row of reads is one butterfly. Sites come in three kinds, marked on the slider track and above the column: `=` the same letter in all six, `≈` both letters in both populations (no help), `≠` one letter above and another below. The result gives counts ("T in 3 of 3 above, C in 3 of 3 below"). The idea: only sites where the letters split by population tell populations apart.
- Tier 3, reference genome. Prompt: "How many reads until the gaps close?" Control: a reads slider over a small seeded coverage simulation. Gaps are hatched outlines; the figure counts the pieces. The result uses the site's vocabulary: a "draft genome" with gaps, then a "chromosome-scale reference" of 21 chromosomes. The slider starts where pieces only merge from then on, and the build fails unless the count falls at every step and ends at 21.
- Science question 1, chromosome fissions (`FissionExplainer`). It spans the prose column: karyotype on the left, two questions and the result on the right, stacked when narrow. The slider runs from no fissions to 39, and its ends are labelled with the two real anchors: 21 (most *Heliconius*) and 60 (the sapho-group maximum). The toggle compares "Along the whole chromosome (butterflies and moths)" with "One centromere (most animals)". With one centromere, pieces left without it are drawn as tilted dashed outlines and counted as lost; the result labels this as simplified. Here the "your turn" ring goes to the unchosen toggle answer, because the slider has just moved by itself.

## Card behaviour contract, October 2026

`.ink-card` is only the look. What a card *does* is declared in markup and implemented once, in `src/styles/global.css` ("Card behaviour") and `src/layouts/Base.astro`:

- `data-card="link"`: the card goes somewhere. Either the card is the `<a>`, or one link inside carries `.card-link` and covers the whole card.
- Text inside a link card can be selected: it sits above the covering link, and the script in `Base.astro` passes a plain click on it to the link.
- `data-card="toggle"`: the card opens and closes a `<details>` (itself, or the one inside). A click anywhere on the card counts, text included, except inside the part that opens (closing would hide what was clicked), on the card's own controls and on any nested card. Dragging to select text never toggles.
- `--card-tone`: colour of the outline and shadow, at rest and raised. Never set by hand: `global.css` assigns green, blue, coral, yellow by the card's position among its siblings, a nested card inherits its parent's, and pastel cards keep an ink outline. To force a colour on one card, add `data-tone="leaf"`, `"sky"`, `"rose"` or `"sun"`; do not write the colour in a `style` attribute (the build check rejects it). On a filled card (`.ink-card--fill`) `data-tone` sets the pastel too; only the Participate Discord card (sky) and, to keep the row distinct, Committees (leaf) use it.
- `.card-media`: a photo frame inside the card; its image leans in while the card is raised (`--card-zoom` sets how far). The frame must clip its image.

Every such card lifts on hover, sinks when pressed, takes the hover look on touch screens when it passes mid-screen (`.is-near`), shows a focus ring and holds still under reduced motion. A card without `data-card` does none of this, so a card that lifts is always a card that does something.

Do not re-implement lift, press, cover links, photo zoom or the touch behaviour inside a component. Add `data-card` and, if needed, style only what is specific to that card while it is raised.

## Actions and colour, November 2026

- One light-theme rust, `#A44A14` (`--c-burnt-600`), for links, labels, the nav Join, the funding banner and every primary button: 5.5:1 on cream, 5.8:1 on paper, 5.9:1 under white text.
- One primary button (`.btn`, or `.btn--primary`): rust with white text in light, `#E38249` with dark text in dark, on cream, on pastel cards and over the hero. Its colours are captured on the root (`--btn-primary-bg/fg`), so a pastel card's ink `--accent` never repaints it. The secondary (`.btn--ghost`) is outlined with no fill and no shadow. Card outlines and offsets are unchanged.
- Labels that end in an arrow and may wrap use `ArrowText` with `.text-link--wrap`, so the arrow stays with the last word.
- Home leadership shows a 4:5 portrait (7rem wide on desktop, about 110 x 138 px; 5.5rem on a phone, about 86 x 108 px, so faces read clearly) beside name, focus and country chips (the chips sit level with the foot of the portrait); institution and profile link run across the card below, and each biography sits behind its own "Más sobre <name>" row, lighter than the institution. Cards share their row tracks through subgrid (name, focus, foot), so focus lines, footer rules and "Más sobre" rows line up across a row even when one name wraps. The grid reads its own width (a container query): one, two, three or four to a row (about 40, 64 and 82rem of window), and any card under about 23rem takes the compact padding, column gap and type (no name wraps from 1024 up). At three to a row a card with a dashed rust outline (`--link`, at least 4.9:1 in every palette) and the invitation "Súmate con una pregunta, un organismo o tu experiencia" fills the ninth cell. From 64rem of window the section starts 2rem below its top, as at four to a row. On a 1366 x 768 laptop heading, intro and both rows of four fit under the header. Opening a biography grows only its own card: a small script holds every other card at its closed size (rows included) and the rows below move down; without JavaScript each card takes its own height. Below 30rem the card shows portrait, name, focus and country chips (in the space beside the portrait, so the card is no taller), and the row holds institution, profile link and biography.
- The "Caligo" wordmark (header and footer) is set in the text rust of each theme (`--link`).
- The footer closes on the page-link row and the network's email; Home leaves the email out because its "Súmate" section shows it just above (`verify-nav` checks this).
- Section labels (`.content-label`, mono uppercase) sit halfway between `--text-faint` and `--text-muted` (5 November 2026), a stronger secondary ink that still reads as a label.
- Deadlines are deep green, not gold: the open "Cierra en N días" chip is `--deadline-fill`/`--deadline-text` (green with cream text in light, a green tint with a leaf outline in dark), so rust is the only emphasis next to it. A closed call keeps the dashed neutral chip and the date in the body face, on the home timeline and in the funding archive alike; those two carry the past state, so `.closed-call-title` stays in the strong text colour.
- Call links say one thing each: "Postula"/"Apply" on buttons, "Ver la convocatoria"/"See the call" on text links to the open call, "Ver convocatoria anterior"/"See past call" for a closed one.
- Every disclosure uses the same bare chevron (`disclosure.css`; the Science questions draw the same shape). External links end with the `external` icon after the label, at 1em.
- Each pilot's title lives once, in `PILOTS` (`src/data/records.ts`), and Science shows it as the question. Since 5 November 2026 Heliconius also has one title on both pages ("How can *Heliconius* chromosomes split and fuse yet still work?").
- Science's published papers are compact rows led by their figure: on a laptop the figure takes about a third of the card (25rem at most, 4:3, white mat) so its shape reads without opening it; on a phone it runs across the top of the card. The figure opens in `FigureLightbox`, which locks the page behind (the scrollbar's width becomes padding, so nothing shifts), fits figure and caption in the window, closes on Escape, the button or the backdrop, keeps Tab inside and returns focus to the figure. A head row above the figure holds "View full size" (the figure at its own pixels, scrolling and draggable; a click on the figure does the same), "Open original image" and the close button, so nothing covers the figure.
- From 80rem the three papers sit side by side and share four subgrid rows (figure, title, caption, source), so each row lines up across the cards; every frame takes the tallest figure's shape (capped at 32rem) and centres its own figure on the white mat. Phone and tablet keep the layouts above.
- About pairs "Why the name Caligo?" with a credited wild *Caligo prometheus prometheus* from Boyacá, Colombia (desertnaturalist, iNaturalist, CC BY 4.0) that shows the hindwing eyespot; text and photo sit side by side once their column is 30rem wide (a container query) and stack below that.
- Pilot project cards are compact rows: a 20rem photograph with its credit on the left; title, taxon, question, then "what the pilot project would test" beside the leads, and the background disclosure closing the right column, so both columns end level.
- The next event gets one home section right under the hero (`HackathonFeature`, copy and dates in `src/data/hackathon.ts`, Joana's flyer of 21 November 2026, revised by Nicol on 23 November): a leaf-outlined card with eyebrow, title, a boxed row of date, place and format (deep green icons in light, leaf in dark), the flyer's three points as a check list, the rust Apply button (the site says "apply", as the doc does, since there is a selection) beside the deadline, the countdown chip, and the poster on the right (25rem, opens in `FigureLightbox`; below 52rem it moves under the text). A deep green pill at the top of the hero copy points to it; every other page carries the announcement banner (`FundingBanner` with props, its own dismissal key). Dates switch everything in the visitor's calendar (`data-show-until`, `data-show-after` in `caligoDeadlines()`): after the registration deadline the button and banner go and the dashed "Postulaciones cerradas" chip stays (its "see you" note goes after the event), and the page's closing Apply box hides; the pill stays until the event ends; after the last day the home section hides.
- The event's full page, `/hackathon` (`HackathonPage`, from Nicol's text of 23 November 2026), reuses the same card in its `page` variant (the description paragraphs in place of the three points), then two columns of short blocks (participation and selection, key dates as a left-ruled list, cost, language) and the provisional schedule as a leaf-headed table like the facilities table; below 48rem each day stacks with the column names as labels. The home card, the banner and the timeline card all link to it; the banner is left off this page. The page stays after the event.

- Pilot projects page (`/projects`): the local projects a call selected come first (`LocalPilots`, data in `src/data/local-pilots.ts`, Nicol's doc of 24 November 2026), on the panel band: flat cards with a thin tone border and a 4px left edge, photo 13rem on the left, title and the team's own summary, and from 72rem a third column with "Lidera/Lideran" and "Institución/Instituciones". Below 48rem cards stack; a photo under 400 px wide keeps its own size, centred in a framed panel. A project shows only once it has a photo; the lead counts the shown and pending ones in words. The network's proposed pilots follow under their own h2 (`#proposed-projects`), with the invitation to propose; the rose call card sits above everything only while a call is open.
