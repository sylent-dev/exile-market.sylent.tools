# Branding

The visual identity of the site: the brand assets, then every design decision settled with the owner during the mock-up, with its tokens. Each decision is written here in the same commit as the change; the options set aside go to [Set aside](#set-aside). The tokens are applied in `src/styles/tokens.css`.

## Brand assets

What the owner provides (process.md, Specifications), where it is kept, and what is missing. The sources go in `src/assets/brand/`; the images derived from them are made by `npm run brand:images`.

| Asset | Format | File | Status |
|---|---|---|---|
| Emblem, in white, and icon, in one red per mode | SVG | `src/assets/brand/emblem.svg`, copied from `../rust-exile-market/assets/logo/`; `src/assets/brand/icon.svg`, drawn here and copied to the application | In place |
| Favicon (SVG, ICO 16/32/48 px) and iPhone icon (180 px) | Made from the icon | `public/` | Made by the script |
| Preview card of the links (1200 × 630 px) | HTML drawn to PNG, converted to JPEG by the build | `src/assets/brand/social-card.html` | In place |
| Colors | Tokens of the application | `../rust-exile-market/specs.md`, Visual style | Reference for one of the two styles of the mock-up |
| Font | Manrope, SIL Open Font License, self-hosting allowed | `../rust-exile-market/assets/fonts/` | Given |
| Video and screenshots | Silent video, images | `docs/mockups/video/`, renders in `outputs/` | The video, the screens of the cards and the still image captured from the application after its audit (2026-11-13), in `src/assets/screens/` and `src/assets/video/`; the small screens of the fan in the video stay those of 2026-11-08 |
| Public contact details and legal information | Text | `src/content/<lang>/legal.json`, from sylent.art | At step 4b |

## Principles

Style H, chosen by the owner on 2026-11-06: the fonts and the grid of a dark, sharp page, and a burst of white shards in 3D on the first screen. The page says at once that the tool is serious and alive, for a player arriving from a dark game. Neutral blacks and white carry everything; red, the blood of the game, appears only under the pointer, on the end of the headline, on the end of the large sentences (after the download, the help), on the two links under the download buttons and on the links of the footer. The motion stays on the first screen, and the rest of the page is calm, so that the steps and the risk read without distraction.

## Logo

In the header, the emblem in white, 26 px, next to the name in capitals; under the pointer or the keyboard focus, the name alone grows a little (+6 %) and doesn't turn red (owner, 2026-11-08). In the footer, the name alone in capitals, at the size of the header, at the bottom right, clear of the back-to-top button (owner, 2026-11-07). On its own line under it, right-aligned, « by Sylent » (« par Sylent ») in `--color-text-weak`, 14 px, the whole phrase a link to sylent.art, white under the pointer or the keyboard focus (owner, 2026-11-08): the author is named without a second brand beside the product.

## Icon and preview card

The icon is the emblem in flat colors, without a square or a gradient, in one red per mode of the system: `--color-accent` (`#e5383b`) in dark mode, `--color-accent-deep` (`#a80f18`) in light mode, the thin inner ring at 55 % (owner, 2026-11-09). A rule inside the SVG follows the mode of the system or of the browser, not the color of the tab. The images of a fixed size (`favicon.ico`, the iPhone icon) and the application take the red of the site, which suits a dark taskbar and the black of the iPhone icon, so that a player finds the same icon in the taskbar after the download. No bronze is left in the brand: the full logo, which had it, is removed and not redrawn (owner, 2026-11-09). The preview card of the links is one image for both languages: the white emblem, the name in capitals and the address on the black of the page, over the grid of the first screen; no sentence, since the description next to it is translated (owner, 2026-11-08).

## Colors

<!-- One line per token: name, value, use, contrast checked against WCAG AA. -->

The values below are in `src/styles/tokens.css`, taken from the `:root` of the mock-up (`docs/mockups/home-page.html`). The contrast is computed against WCAG AA.

| Token | Value | Use |
|---|---|---|
| `--color-background` | `#0a0a0a` | The page. White text on it: 19.8:1. Weak text: 7.9:1. |
| `--color-band` | `#0d0d0d` | Every other block. |
| `--color-surface` | `#1a1a1a` | Keys, grey frames. |
| `--color-border` | `#262626` | Separators, the line of the timeline of the patch notes. |
| `--color-tag` | `#262626` | The background of the tags « Changed » and « Fixed » of the patch notes, with `--color-text-weak` (6:1). |
| `--color-text` | `#ffffff` | Main text. |
| `--color-text-weak` | `#a3a3a3` | Secondary text. |
| `--color-text-faint` | `#858585` | The text around a link without an underline: 5.3:1 on the page, 3.7:1 against the white link. |
| `--color-accent-deep` | `#a80f18`, « Blood », chosen by the owner on 2026-11-06 | One shard in five and the line around the download buttons under the pointer, decorative. The background of the tag « New » of the patch notes, with white text (7.6:1). |
| `--color-control`, `--color-control-hover` | `#0a0a0ab3`, `#0a0a0af2` | The square buttons over the page: back to top and those of the lightbox, at rest and under the pointer or the focus. |
| `--color-veil` | `#0a0a0aeb` | The veil of the lightbox, the page background at 92 %. |
| `--color-accent` | `#e5383b`, 4.7:1 | The end of the headline, the links under the buttons, the hover of the other links. |

## Typography

Two fonts only (owner, 2026-11-06 and 2026-11-08), under the SIL Open Font License: Manrope for everything, titles, text, buttons, keys and commands, which only a heavier weight marks; Cormorant Garamond in italics for the subtitle only. The sizes per role are the `--size-*` tokens of the mock-up; the patch notes add `--size-version` (24 px, the number of a version), `--size-tag` (11 px, its tags) and `--size-small` (12 px, the link to its files). The headline is white, its last words « Its price. » / « Son prix. » in red (owner, 2026-11-06). The section titles are in capitals and keep their accents in French, over a large faded word.

Apostrophe of the titles (owner, 2026-11-09): the straight one (') in the French titles and large sentences set in Manrope, compared on the whole page; the text of the page keeps the typographic one (’), as French typography asks. Manrope has only these two, and replaces a straight one by the curved one through its `calt` feature in a few sequences of lowercase letters (`l'e`, English contractions): a new title with an apostrophe is checked by eye.

## Spacing

`--space-N` = N × 4 px.

Vertical rhythm of the download area (owner, 2026-11-06): the same gap above and below the links, between the buttons and the links, and between the links and the video (`--download-rhythm`, 12 px, which leaves the first screen as tall as before). The links carry their own font and line height, so that the visible text also sits at the same distance from both.

## Layout and shapes

Content width 1120 px, sharp corners, breakpoints at 720 px, and at 860 px for the not-found page, where the two languages take the whole width. A page shorter than the screen keeps its footer at the bottom of the screen (owner, 2026-11-08).

Gap under the first screen (owner, 2026-11-08): the end of the first screen keeps `--band-padding` before the next band, 80 px on a computer and 48 px on a phone, the same as under the fan of cards, so that the vertical rhythm is even. On a laptop of 1366 × 768, the change of background then falls just under the end of the screen; the video stays whole.

First screen on a computer (owner, 2026-11-06): centered, the headline, the subtitle, the download buttons, then the video under them, which puts the tool forward. The video follows the height of the screen, about 600 × 338 px on a screen of 1280 × 720, so that it stays whole and the title of the next block shows under it, which invites the visitor to scroll.

## Components

Language link (owner, 2026-11-06): the flag of the other language alone, without text, drawn in SVG since an emoji flag shows as two letters on Windows. The owner accepts that it says less than a word. Its name stays for screen readers (`aria-label`) and under the pointer (`title`), and it is clickable on 44 × 44 px.

Links under the download buttons (owner, 2026-11-06): one per line and centered, in bold red, white under the pointer, without an underline. No text sits around them, so that their color doesn't have to tell them from it (WCAG 1.4.1).

Links of the footer (owner, 2026-11-08): the same, in red, white under the pointer, without an underline, at their weight and size; they sit in a list, without text around them.

Order of the links under the buttons (owner, 2026-11-08): on a computer, « All versions and checksums » first, right under the buttons since it belongs to the download, then the risk for the account, then « Why does Windows show an alert? », which leads to its question, the first obstacle of a Windows player. On a phone, without buttons, the risk first, then the versions.

Questions (owner, 2026-11-08): in blood red like the small links, but at `--size-subtitle` and in 700, so that they read as titles and not as links; the answers stay in the body color. The links of the answers are red, white under the pointer or the keyboard focus, without an underline, like those of the legal pages (owner, 2026-12-09): the red keeps 4.2:1 against the white of the answers, above the 3:1 that WCAG 1.4.1 asks of a link without an underline.

Back-to-top button (owner, 2026-11-08): at 60 % opacity at rest, so that it hinders less when it passes over the content; under the pointer or the keyboard focus, fully opaque, with a white chevron, a white border and a nearly opaque background. It scrolls smoothly, and at once when the visitor asked to reduce motion. The name in the footer stays clear of it at every width, the scrollbar included.

Bands (owner, 2026-11-08): no line between them nor above the footer, on any page; on the home page, two very close blacks alternate.

Legal notice (owner, 2026-11-08), and the privacy policy and the code signing policy that follow it (step 5l): one column, its title on the grid of the first screen with the red fluid under the mouse, its headings in white (red like the questions until 2026-12-01: they can't be clicked, owner), its links red, white under the pointer, without an underline (owner, 2026-12-01), then a button back to the home page in the style of the Linux download button, so as not to weigh as much as the main action.

Not-found page (owner, 2026-11-08): the grid of the first screen; a huge 404 in blood red behind, at 15 % opacity; the two languages one under the other, in the second half of the page on a computer, the text aligned on the left, each with a button in the style of the Linux download button. Its sentence holds on one line down to phones of 345 px, at a font size a little smaller than in the mock-up (the room divided by 25 and not 24), where it was cut on a phone of 390 px. No link to the other language, and a footer reduced to the name, since the page holds both languages.

Patch notes (owner, 2026-11-19, step 5h3, `docs/mockups/patch-notes.html`): the style « Sober », lines only, like the legal notice. At the top, on the grid of the first screen, which runs down over the first versions before it fades out, the link « ← Back to the home page » / « ← Retour à l’accueil » on the left, in `--color-text-weak` at 14 px, white under the pointer; then the title, centered on a computer, and its lead: « What changed in each version of Exile Market. » on a computer, « What’s new » / « Quoi de neuf ? » on a phone, where the long one ran on two lines. The timeline: a grey line of 1 px, a dot of 11 px per version, hollow, the latest one filled in white (owner, 2026-11-19: red there made too much red with the tags and the links). Left of the line, right-aligned, the number at 24 px, the date in `--color-text-weak`, and « Files and checksums » in red at 12 px, without an underline and without an arrow, white under the pointer. The tags are small capitals in a box of 2 px radius: « New » in white on `--color-accent-deep`, « Changed » and « Fixed » in `--color-text-weak` on a dark grey (`#262626`, 6:1), without a border. On a computer, the tags make a column left of the texts; on a phone, each text comes under its tag, which read better than a text starting beside it. In the header, the number « v0.2.0 » left of the flag, plain text in `--color-text-weak` at 14 px, white under the pointer and on the page itself, 44 px high for a finger like the flag. A version not translated yet (step 5h4, not in the mock-up): « Cette version n’est pas encore traduite. » above its changes, in `--color-text-weak` at 14 px, the tags in French and the texts in English.

Donation banner (owner, 2026-11-08): one thin line above the header, 36 px high plus its border, on the background of the page: « Exile Market is free. » in `--color-text-faint`, then the link to Ko-fi in red, white under the pointer or the keyboard focus, like the links under the download buttons, 14 px. The grey and the red have nearly the same luminance, so the 700 weight of the link is what tells it from the text around it (WCAG 1.4.1). Built on 2026-11-14 (step 5d), on the home page and the legal notice, in an `aside` named « Support » / « Soutien » for screen readers. It wraps the link, whole, onto a second line only when one line doesn't fit, the French one at 320 px. It takes its height from the video of the first screen (`--first-screen-rest`), so that the title of the next block stays in sight.

Links to another site (owner, 2026-11-14): they open in a new tab, so that the page stays open, without an arrow or any other sign on the screen; screen readers hear « (opens in a new tab) » at the end. The download buttons stay in the tab. Set aside: an arrow ↗ after each of them, which would have told sighted visitors too.

Download buttons (owner, 2026-11-06): Windows and Linux side by side, with the same size and always in this order. Both are outlined, without a background even under the pointer, and the detected system changes nothing. Windows has a white border and Linux a grey one, which gives Windows a little more weight (owner, 2026-11-06).

Join us on Discord (owner, 2026-11-28, step 5i, `docs/mockups/discord-link.html`): the variant « P2 · Message », a message of the Discord server as in Discord, the most human and the most bot-like at once, which the owner liked for that. A square box, 8 px around its two lines, 51 px high (at least `--height-discord`, 44 px for a finger), no rounded corner and no tail, on the dark grey of the cards (`--color-surface`) with a border of `--color-border` that turns `--color-accent-deep` under the pointer or the keyboard focus. Its avatar is the logo of Discord, white on a square of `--color-accent-deep` (`--size-discord-avatar`, 30 px), as the « New » tags of the patch notes; then « Sylent · #em-help » in `--color-text-faint` at 12 px, and under it « Join us on Discord » / « Rejoins-nous sur Discord » in white, 700, at 13 px (`--size-link-small`, as the links above it); a red dot of 10 px (`--color-accent`), as an unread message, on its top right corner. It comes last in the download area, 12 px under the links (`--download-rhythm`), centered, on a phone too. In the footer, a plain text link like the others, without the logo. The logo of Discord is never recolored, edited or distorted (`docs/external-services.md`, Discord): the owner's idea of a red logo isn't allowed, hence the white logo on red.

Footer by category (owner, 2026-11-29, step 5k, `docs/mockups/footer.html`): four headings with their links, « Legal » (the legal notice, « License GPL »), « Project » (the source code, the patch notes), « Community » (Discord), « Other tools » (Pathweaver, its name alone), side by side on a computer, two by two on a tablet (up to 960 px, where the four columns ran past the screen in French) and one under the other on a phone; then a last row, without a line above it: the disclaimer on the left, « Exile Market / by Sylent » on the right, where it stood, clear of the back-to-top button. The links stay red, white under the pointer, as before. The headings (owner, 2026-11-29): white capitals of Manrope 800 at 12 px, spaced by 0.1 em, on a blade of `--color-accent-deep` mixed at 80 % with the background (`--color-blade`, #880e15, 9.9:1 with the white), solid, its bottom right corner cut by 10 px (`--blade-cut`); behind it, 5 px right and down (`--blade-offset`), the outline of the same blade, 1 px, in `--color-accent-deep` at 35 % (`--color-blade-outline`). The blade hides the outline where they overlap, which gives the depth; nothing moves.

The footer of step 5l (owner, 2026-11-30, `docs/mockups/footer.html`): « Privacy policy » and « Code signing policy » under « Legal », between the legal notice and the license; the sentence of the SignPath Foundation (`specs.md`, Code signing policy) on a second line under the disclaimer, in its grey, its two names red links, without an underline like the other links of the footer (owner, 2026-12-01, against the code review, which asked for one: the red alone tells them from the grey, WCAG 1.4.1). Behind the footer, the red emblem (`src/assets/brand/emblem.svg` as a mask, in `--color-accent`) as a watermark, its center at 82 % of the column of the content, near the name on every screen (at 75 % of the whole footer it drifted to the edge of a 2560 px screen, owner, 2026-12-01), 320 px wide, at 6 % opacity (10 % in the mock-up, which took the red links under 4.5:1 where they cross it, code review), its lower 35 % cut by the bottom of the page on purpose; over the grid and its fluid, under the text; the same at every width, cut by the right edge too on a phone; not on the not-found page, whose large 404 is already its watermark.

On a phone, the first screen is centered as on a computer: the headline, the subtitle, the sentence that replaces the buttons, its links and the message of Discord (owner, 2026-11-28; until then everything stood on the left there, which looked odd). That sentence holds each of its two sentences on its own line, at 14 px (`--size-label`), the longer, French one fitting from 344 px. The link « All versions and checksums » stays on a phone: it costs nothing, and a phone can follow a release through the GitHub application (owner, 2026-11-28).

Before the tag (owner, 2026-11-09): « Coming soon » stands alone in a frame with the shape of the main button, white border and white text at full contrast, as wide as a button on a phone. It stays a text: not a link, not focusable, nothing under the pointer. Plain text was too easy to miss for an information this important.

The titles of the blocks are centered on a computer and have no faded word behind them, which took too much height for what it adds (owner, 2026-11-06).

Under the first screen, no block of steps and no title: one sentence at the size of the headline, the game mode in white then in blood red, each on its own line (owner, 2026-11-07). It is the only thing players can't guess after the download: they know how to extract and run an executable, and the Windows alert is handled in the questions. Its band has no border, only its background, and keeps the padding of the other bands, so that on a laptop the sentence starts below the first screen (owner, 2026-11-07). Once, when 60 % of it is on the screen, its two lines come in from outside the screen in 1.2 s, the first from the right, the second from the left 0.12 s later, with the ease-out of the button line. On a large screen or a phone, the sentence is already in sight, so it comes in at the arrival. With reduced motion, it is in place at once.

The help block, last before the footer, takes the same style (owner, 2026-11-08): no visible title (« Help » stays for screen readers), « A problem? » large and in blood red, then the rest of the sentence on its own line, much smaller (`--size-subtitle`, in the text font), coming in the same way. Its link has no underline: it stands out from the text around it by its white and its 700 weight, the text being in `--color-text-faint` (#858585, 3.7:1 against the white, WCAG 1.4.1; 5.3:1 against the background). It turns blood red under the pointer or the keyboard focus, like the other white links. Its band keeps the plain background, so that the bands still alternate.

The block « What it does » has no visible title (it stays for screen readers) and no video (owner, 2026-11-07). Three real screens of the application stand side by side, straight, overlapping by half, without border or rounded corners: copy an item, see its price, refine. The middle card lies over the two others, as in a hand, so that each keeps a side to point at. The card under the pointer (on a phone, the card tapped; with the keyboard, the card focused) comes in front of all, a little larger and lit, the others stay dimmed; the price card is in front by default. Its title and text show on the right of the cards on a computer, aligned on the left; the title holds on one line, its size following the width of its column up to the size of the block titles, and the text has the size of the subtitle; on a phone, under the cards, centered, at the size of the body text. The cards follow the width of their column, so that they never reach the text. The grid of the first screen comes back in the lower half of the block only, the mirror of the first screen, faded upwards, and the red fluid runs along it under the mouse, as on the first screen (owner, 2026-11-07). The hero shows the deck video (C) by default, the owner's preference, still waiting for the friends' feedback.

The screens in a lightbox (owner, 2026-11-16, step 5f, `docs/mockups/card-lightbox.html`): on a computer with a mouse, the card in front takes the zoom-in pointer, and a click (or Enter) opens its screen over the page, at most at its real size (420 × 720 px), smaller on a short screen, on a veil of the page background at 92 % (`--color-veil`). The card leaves the deck and grows from its place to the middle in 0.5 s (`--ease-draw`), and goes back there when closed. Under the screen, its title only, in Manrope 800 at 22 px (`--size-lightbox-title`): the text of the deck is already next to the cards. On both sides of the screen, a button to the previous and the next one (← → also), the deck behind following; at the top, « 2 / 3 » in `--color-text-faint` on the left and a cross on the right; the three buttons in the look of the back-to-top button, without its transparency. Esc, the cross or a click beside the screen closes it. A phone or a tablet without a mouse keeps the tap that brings a card in front, and the zoom of two fingers. With reduced motion, the lightbox appears and goes at once.

The questions of the block « Questions » are in blood red (`--color-accent`, 4.6:1 on the band, AA), their answers in white: all in white, the block read as one mass of text (owner, 2026-11-07). The line on the left of the answer about the account is grey (`--color-button-line`, the grey of the Linux button), so that the red stays for the questions.

## Motion

The burst (Three.js): 420 shards, one in five in blood red and the others white (owner, 2026-11-06), leave the center at load and at each click on a download button, 110 on a phone, dimmed there behind the text. It covers the first screen only and stops once out of sight. Below 24 images per second over 3 s, it freezes on a still image; with reduced motion, it starts as one. Without WebGL, the page stays whole.

The grid of the first screen holds the upper half and fades out towards the middle, with no sharp edge (owner, 2026-11-06). Under a mouse, a red fluid (`--color-accent`) runs along its lines, as on sylent.art: the pointer pours it into the crossings around it, more as it moves faster, and it spreads to the next crossings and fades out in about a second, each line glowing a little (owner, 2026-11-19, step 5h3, built in step 5h4 on every grid of the site, 2026-11-20). Never with reduced motion. The footer has its own grid, whole, without a fade, its cells of 40 px (`--grid-step-footer`): the fluid runs on it too, along its own lines (owner, 2026-11-29, step 5k).

A blood line of 2 px with a glow draws itself around a download button under the pointer or the keyboard focus, clockwise from the top left corner, fast then slower in 0.7 s, so that it answers the pointer at once, and goes back in 0.25 s (owner, 2026-11-06). With reduced motion, it appears at once.

The message of Discord comes in once, when 60 % of it is in sight (owner, 2026-11-28): three dots « type » under its channel for 2.1 s, the words come letter by letter in 0.9 s, one step per letter in both languages, then the red dot pops in with a small overshoot (`--ease-bounce`). On a computer it plays at the arrival, on a phone when the visitor scrolls to it. Without JavaScript or with reduced motion, it shows whole at once.

The video, « The deck » reworked (owner, 2026-11-08), 10.9 s, silent, tells the headline in order. One item: a card with a real unique, Headhunter, sober like the application, without frame or image of the game (clause 8), its lines appearing one by one so that its modifiers can be read. One shortcut: Ctrl + D in 3D in front of the dimmed card, with a shock wave. Its price: the card turns over and its back is the real window of the application, with the name of the item readable under the word and the prices of poe2scout. Then the fan of real screens, and the name, which closes it. The three words have no final period, unlike the headline, since they appear one at a time; each stands out of a black fade over the card, long and eased so that no edge shows on it (owner, 2026-11-08), then keeps growing slowly (3 % per second) and sinks a little (6 px per second). The card and its prices come from the capture of 2026-11-13, after the audit of the application; the small screens of the fan stay those of 2026-11-08.

The video tilts slightly under a mouse (4.5° around the vertical axis and 3.5° around the horizontal one at the edges of the window), never with reduced motion. A click anywhere on it pauses it or plays it again, the whole video being one button for the keyboard (owner, 2026-11-16, step 5g); stopped, a large play button stands in its middle. The pause stops the video only, not the rest of the page, and isn't kept for the next visit (2026-11-09: storing it would add something in the browser of the visitor, for a small gain). With reduced motion, the still image shows with the play button, and the video is downloaded only if the visitor presses it.

The video in a lightbox (owner, 2026-11-16, step 5g): on a computer with a mouse, a small square button in its bottom right corner, two diagonal arrows in the look of the former pause button, « Enlarge the video » / « Agrandir la vidéo », opens it over the page, in the lightbox of the screens, at most at its real size (1280 × 720 px), smaller on a small window, rather than in full screen, which would blur it. The button shows once the video has a frame, so that the lightbox never opens on an empty video. The video grows from its place like a card of the deck and goes back there, where the still image waits; it keeps playing where it was. The lightbox holds the video only, without title or counter, and the cross at the top right; stopped, the video shows its large play button there too. A click on the video pauses it, a click beside it, the cross or Esc closes the lightbox.

## Tone of the texts

French addresses the visitor with « vous », like the application. One exception, the owner's choice (2026-11-28): « Rejoins-nous sur Discord », in « tu » as Discord does. Short, factual sentences in plain words, for a new player; no superlatives and no exclamation marks. The headline goes straight to the point: the item, the gesture, the price (`specs.md`, Value proposition, chosen by the owner on 2026-11-06).

## Icons and images

<!-- Where they come from, their license, their format and sizes. -->

The screens and the video keep the status line of the application, with the name of poe2scout: they show the real window, and poe2scout is the source of the prices, already named in the texts of the page, not a tool it is compared with (owner, 2026-11-09).

## Accessibility

<!-- Contrast, focus, the minimum size of touch targets, the alternative texts. -->

## Set aside

<!-- The options compared and not kept, with the reason, so that they are not proposed again. -->

- For the link to Discord (2026-11-28, step 5i), over three rounds: a third outlined button as wide as the two download buttons, a small outlined button, a large button in the violet of Discord; then a small tag in the violet of Discord, above the buttons, under them, or astride their lower edge, round or square, in small capitals, pulsing; Discord in the donation banner next to Ko-fi, which would weaken both calls and doesn't fit a phone; then, in the red of the site: a line on each side, a red outline (liked), the logo on a red square beside the words, the red line of the buttons drawing the tag (liked), a tag hanging from the gap of the buttons by a red thread, a shine, an impact with sparks, a glitch, shock waves, the logo peeking out from under the buttons, a beam of light dropping a loot label. Anything between the buttons and their links: the links all belong to the download, and Discord cut them off from it. The logo in red or at a lower opacity: the guidelines of Discord forbid it.
- For the icon, compared at its real sizes on 2026-11-09: the bronze of the application (2026-11-08), which didn't match the black, white and red of the site; the white emblem on a bright red, a deep red, a black or a red metal square; the emblem in a red metal gradient; two colors in both modes (the rings in the deep red, the diamonds in the red of the site), whose deep red stood out little at 16 px on a dark tab; a third ring outside, thick or thin, and the inner ring removed; from the chosen icon, a ring cut around the diamonds, a heavier stone, octagons, a compass star, a shattered ring and a monogram E.
- A preview card per language with the headline on it, and the white emblem as the icon of the browser tab (2026-11-08): see Icon and preview card.
- The other videos, compared with the friends of the owner: The gesture, The corridor, The big bang, The blood, and the first version of The deck, whose words didn't match the images (« One item » over a price, « One shortcut » over an empty window). Removed on 2026-11-08. The guided tour is kept, in case (`docs/mockups/video/normal-b.js`, its renders in `outputs/`), not used on the page.
- Bodoni Moda italic as the second font, and the second font on all the text: Cormorant Garamond on the subtitle alone was kept (2026-11-08).
- For « Coming soon », a real disabled button, greyed by convention and so harder to read than the plain text it replaced, and two frames « Windows » and « Linux », two more things to try to click (2026-11-09).
- For the opening of the lightbox of the screens, compared on 2026-11-16: a fade, the card turning over on its way as in the video, a red line opening the screen like a blade, white shards assembling it, an impact with a red shock wave and a shake. Also the text of the card under the screen, beside its title: the deck already shows it.
- For the video (2026-11-16, step 5g): the full screen of the browser, which would blur a video of 1280 × 720 on a larger screen; a small pause button in its corner, replaced by the click on the whole video; a title or a text around it in the lightbox.
- For the apostrophe of the titles, compared on 2026-11-09: the typographic one of Manrope, the same a little apart from the letters, and the typographic one borrowed from Inter, Poppins, Montserrat, Plus Jakarta Sans or Lora, which would have needed one more small font file.
- A pause button for the burst of shards: the owner sees no place for it and doesn't want it (2026-11-08). The burst stays still when the visitor asked to reduce motion.
- For the legal notice, two columns on a computer: the order of reading gets less clear for no gain (2026-11-08).
- For the not-found page: the two languages side by side with a line between them, then the text aligned on the right, then buttons in the style of the Windows button, too strong for this page (2026-11-08).
- For the questions, three treatments compared on 2026-11-08: white questions with grey answers; the same with a red shard before each question; large white titles separated by lines. The owner kept the red, larger, since white text everywhere lacks contrast.
- The white Sylent wordmark next to the name in the footer: two brands side by side compete, and the owner prefers the author in grey text under the name (2026-11-08).
- « by @sylent » in the footer: the @ reads as an account, and `@sylent` on GitHub is someone else's, while the source code link led to `aunimhsn`, renamed `sylent-dev` on 2026-11-14 (2026-11-08).
- The video The Guided Tour, small, in the block « What it does on your computer »: this block reassures about what the tool touches, and the interface would be hard to read in that column (owner, 2026-11-08).
- For the donation banner, three louder treatments compared on 2026-11-08: a full red band with a cup and « buy Sylent a coffee on Ko-fi », which competes with the download buttons; a ticker, which moves all the time and would need a pause button; a band that fills with red under the pointer, with a button to close it. The owner kept the discreet line.
- For the hover of the help link, three livelier effects compared with the plain red on 2026-11-08: a glowing red line drawn under the words; an explosion (letters blown away and back, shards, a shock wave); a bug that walks under the words and is crushed at the end, the words turning red behind it. The owner kept the plain red.
- A title « Help » above a sentence in the body size: the owner prefers the help as a large sentence, like the one after the download.
- The name very large across the footer: the owner prefers it at the size of the header, at the bottom right.
- The first screen with the text on the left and the video on the right (wireframe v1, lead A): the centered layout puts the tool forward better.
- A main button for the system of the visitor, with the other system as a small link: the owner wants both systems plainly visible.
- A filled button for the detected system: it leads the eye straight to the right one, but it treats Linux as second. Two grey borders: nothing then marks the main action of the page.
- A video cut by the end of the first screen, to make the visitor scroll: it would hide the proof, and that end moves with each screen. The title of the next block does this job.
- A link « How to start it » under the buttons: the title of the next block shows that the steps exist, unless the mock-up finds otherwise on a laptop.
- The other styles compared on 2026-11-06, not kept when the owner chose H: A · Slate (the colors of the application), B · Catalogue (warm paper, a serif), C · Night (the base of H, without the burst), D · Rare (the yellow of a rare item floods the page), E · Voltage (electric indigo and lime), F · Burst (the burst of H in the colors of the rarities, behind the whole page), G · Meltdown (a molten shader through cut-out letters), I · Line art (shards in wire), J · 3D grid (the grid as a floor of the scene). The Git history keeps the mock-up with them once committed; the code of F, I and J can be found there.
- Shards in several colors: the owner wants fewer colors, white with the blood red of the page.
- Anaheim for the text and JetBrains Mono for the keys and the commands: the first looks odd to the owner and widens in bold, and three fonts are enough.
- A metro map of the steps after the download, white for Windows, grey for Linux, joining into a red line, with the blood walking the route under the pointer: kept for a while, then the owner chose a single sentence, since players know how to extract and run an executable (2026-11-07). A copy of the page with the metro is in `outputs/2026-11-07-home-page-with-metro.html`, not committed.
- Other drawings of the path (a fork, a tree, a vertical metro, a circuit, a river of blood, blades), and two calmer versions of the metro (lines that only draw themselves; signs on the lines with a slow train): the owner keeps the explosive metro, read from left to right.
- A final node at the end of the red line: not interesting for the owner.
- A glow on the red of the metro, and a gradient from the branches to the red line: the owner wants flat colors.
- An animation at the entry of the block (lines drawn, a shock, sparks, trains): the owner wants it slower and only under the pointer.
- Veins of blood in place of the metro (veins, capillaries, a beat, a heart, a hemorrhage, a tissue): tried on a canvas, the owner stays on the metro.
- A video at normal temperature (A or B) next to the cards: the text of the card in front takes its place (2026-11-07).
- A fan of cards held as in a hand, tilted, with a red rim and rounded corners: the owner prefers them straight, plain and larger (2026-11-07).
- Three screenshots side by side under the title « What it does », each with its title and text: replaced by the fan of cards and a video (2026-11-07).
- Faded words behind the titles of the blocks: too much height for what they add.
- The path after the download in Three.js: the information of this block must stay still and readable.
- A grey background on the buttons under the pointer: it dulls the red line. A line of 1 px without a glow: not marked enough for the owner.
- Orange under the pointer: the owner wants red, for the blood of the game.
- A darker red (`#7a0c12`, `#e03a3e`) and a brighter one (`#d9121f`, `#ff4d4f`): the owner chose the one between them.
- The other headlines, the former one being hard to read and far-fetched: « What’s your loot worth? » / « Votre loot vaut combien ? », « Stop giving your loot away. » / « Ne bradez plus votre loot. », « Stop selling blind. » / « Ne vendez plus à l’aveugle. », « Ctrl + D. The price. » / « Ctrl + D. Le prix. », « The price of your loot, in one move. » / « Le prix de votre loot, en un geste. ».
- The other fonts tried on the subtitle on 2026-11-06, the owner keeping Cormorant Garamond italic and Bodoni Moda italic to choose between later: Instrument Serif, Playfair Display, Fraunces, Newsreader, DM Serif Display, Spectral; the scripts Caveat, Dancing Script, Kaushan Script, Satisfy, Pacifico, Sacramento, Allura, Great Vibes, Homemade Apple; the atypical Grenze Gotisch, Pirata One, UnifrakturCook, Cinzel, Almendra, IM Fell English, Special Elite, Space Mono, VT323, Silkscreen, Major Mono Display.
- « Before installing, » before the link to the risk, and both links on one line: the line was too long.
- A language link with text, with or without a flag: the owner prefers the flag alone.
- For the patch notes (2026-11-19): the style « Lit », the changes on cards, the lead in Cormorant italic, a red dot with a glow on the latest version and the top of the line in red; the number in the header outlined, after a red dot, or after the words « Patch notes »; « New » on the bright red, under AA with white text at 11 px (4.2:1); the latest dot in red.
- A red light within 190 px of the pointer on the grid (`--grid-light-radius`, 2026-11-06 to 2026-11-19): replaced by the fluid of sylent.art, more alive and shared with the owner’s other site.
- For the footer by category (2026-11-29): the name on the left and the headings on the right (lead B of the wireframe), which left the corner chosen for the name; the headings two by two on a phone; white links, red under the pointer; a description under Pathweaver (« Build planner »); a line above the last row.
- For the sentence of SignPath in the footer (2026-11-30): in faint small text under the links of « Legal » (S2), next to the page it explains, which made that column the tallest.
- For the headings of the footer (2026-11-29), eleven other treatments: white capitals widely spaced, the serif italic of the subtitle, numbered 01 to 04; a red dash, a large title ending in a red full stop, a red shard; a red watermark behind the links, a chromatic split that shakes under the pointer; a terminal that types itself, an item tooltip between two red lines, the channels of the Discord server. For the blade, a full red shadow, a stack of three blades, a bright red edge, a slide under the pointer, a blurred glow, a tilted blade behind, and a front blade that lets the one behind show through (glass).
