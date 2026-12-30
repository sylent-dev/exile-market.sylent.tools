# Specifications

## Goal

`exile-market.sylent.tools` is the official download page of Exile Market, a desktop price checker for Path of Exile 2 items, by Sylent. A visitor must understand in a few seconds what the tool does, decide whether to trust it, and download it in one click.

It must be online before the tag `v0.1.0` of the application (timeline in [roadmap.md](roadmap.md)), then serve the players who arrive at Path of Exile 2 1.0, on 2026-12-11. It replaces the placeholder page served today at this address, which has no URL to keep.

## Audiences

- **Players without a price tool**, many of them new at 1.0, on a computer: they want to know what it does and to get it without reading much.
- **Careful players**: an unsigned executable from an unknown author worries them, and the Windows alert confirms the worry. They look for what the tool does on their computer and whether their account risks anything.
- **Players on a phone**, coming from a clip or a post: they can't install anything there, and must leave with the address to open later.
- **French speakers** are a main audience: every text exists in French, addressing the visitor with « vous », like the application.

## Value proposition

The promise, as the headline:

- « One item. One shortcut. Its price. »
- « Un objet. Un raccourci. Son prix. »

The subtitle carries the game and the gesture:

- « Copy an item in Path of Exile 2 and see its price in a small window over the game. »
- « Copiez un objet dans Path of Exile 2 et voyez son prix dans une petite fenêtre par-dessus le jeu. »

What proves it: the video of the tool at work, and the open code. No invented proof: no count of users, no testimonial, no figure that hasn't been measured (backlog, Polish).

The page shows what the tool does; it never compares it with another tool and never names another application. It never presents the tool as approved by Grinding Gear Games, as following their terms, as safe, or as early access.

## Main action

Download the application. The buttons link straight to the file (`releases/latest/download/<stable name>` of `sylent-dev/rust-exile-market`), never through the release page; the browser downloads it and the visitor stays on the page, where the steps after the download are written.

| Visitor | Download area |
|---|---|
| Before the tag `v0.1.0` | « Coming soon » / « Bientôt disponible » in a single frame with the shape of the main button, in place of the buttons: a text, never a link to `#` |
| Windows, Linux, system not detected, or no JavaScript | Two outlined buttons of the same size, side by side, Windows with a white border then Linux with a grey one: this is the HTML of the page, which works alone; the script only replaces them for macOS or a phone |
| macOS | No button. « Exile Market isn't available on macOS. » / « Exile Market n’est pas disponible sur macOS. » |
| Phone or tablet | No button. « Exile Market runs on a computer. Open exile-market.sylent.tools on yours. » / « Exile Market s’installe sur un ordinateur. Ouvrez exile-market.sylent.tools sur le vôtre. » Each sentence on its own line, whole, from a phone of 360 px (owner, 2026-11-28). |

The buttons read « Download for Windows », « Download for Linux » / « Télécharger pour Windows », « Télécharger pour Linux ». The detection must test Android before Linux, since Android also calls itself Linux, and tell an iPad from a Mac by its touch screen.

Under the buttons, one link per line, centered (owner, 2026-11-08; on a phone too, like the whole first screen, owner, 2026-11-28): all the versions and their checksums (the release page), « All versions and checksums » / « Toutes les versions et leurs checksums »: players who know the subject say checksum, not « somme de contrôle »; the risk, « Know the risk for your account » / « Connaître le risque pour votre compte », linked to [that passage](#home-page); then « Why does Windows show an alert? » / « Pourquoi Windows affiche-t-il une alerte ? », linked to that question. On a phone or a tablet, without buttons: the risk, then the versions. They are absent on macOS and before the tag. The page shows no version number nor file size, which it couldn't keep up to date without a change at each release.

**Join us on Discord** (owner, 2026-11-28, step 5i): last in the download area, on every system once the downloads are open, a link to the channel `#em-help` of the Discord server « Sylent », the owner's server for their tools of Path of Exile 2 (`https://discord.gg/nYRxbNankS`, an invite that never expires). It comes after the links, since they all belong to the download (the other versions are downloads too, the risk and the alert come before or right after it), and the community comes once the rest is seen. It shows as a message of the server, « Sylent · #em-help » above « Join us on Discord » / « Rejoins-nous sur Discord »; screen readers hear both lines, in that order (`docs/branding.md`, Components). It opens in a new tab. « Rejoins-nous » says « tu », as Discord does: the only French text of the site that does, by the owner's choice, against the « vous » of the rest.

The wording about macOS says what the tool does, not what the game does: Steam lists the game for Windows only (checked on 2026-11-06), but a third-party source speaks of a Mac client, and the standalone client wasn't checked.

**After the download** (owner, 2026-11-07): one sentence, the only thing players can't guess: « Do not forget to set the game in windowed fullscreen or in a window. » / « N'oubliez pas de mettre le jeu en plein écran fenêtré ou en fenêtré. » The Windows alert is answered in the questions, reached by a link under the buttons; the help for Linux (Wayland, the clipboard) stays in the README of the application.

## Content tree

The home page, the patch notes, the legal notice, the privacy policy and the code signing policy, in both languages. There is no navigation beyond the logo, the version number that leads to the patch notes, the language link and the footer.

## Pages

The mock-up (`docs/mockups/home-page.html`, approved by the owner on 2026-11-08) is the reference of the three pages, and `docs/branding.md` records each decision. The blocks below are in their order of reading, the same on every width.

### Home page

1. **Header**: the logo and the name, the number of the latest version that leads to the [patch notes](#patch-notes), the link to the other language.
2. **First screen**: the headline, the subtitle, the download area, and a short silent video of the tool at work, the first thing seen.
   - Everything is centered, in one column: the headline, the subtitle, the buttons and their links, then the video; on a phone too, where the video comes before the download area (owner, 2026-11-28: the text on the left there looked odd).
   - The size of the video follows the height of the screen, about 600 × 338 px on a screen of 1280 × 720, with a ceiling on tall screens, so that it stays whole. No video is ever cut by the end of the screen.
   - The video is « The deck » (`docs/branding.md`, Motion): a card with a real unique, Ctrl + D, the card turns over on the real window of the application and its price, a fan of real screens, the name. No image of the game beyond what the window of the tool shows: clause 8 of the terms of Grinding Gear Games covers streams and video sharing sites, not clearly a video hosted on this page.
   - The video has no sound, loops, and plays only when the visitor hasn't asked to reduce motion; otherwise it shows a still image, with a way to play it. It weighs about 3 MB at most (`docs/external-services.md`, GitHub Pages).
   - A click anywhere on the video pauses it or plays it again: for the keyboard and screen readers, the whole video is one button. On a computer with a mouse, a button in its bottom right corner, « Enlarge the video » / « Agrandir la vidéo », opens it in the lightbox of the screens, at most at its real size (1280 × 720), rather than in full screen, which would blur it; the lightbox holds the video only, a click on it pauses it, a click beside it closes it.
   - The video was captured from the application after its audit, on 2026-11-13, and is captured again when its interface changes (`docs/technical-choices.md`, Video of the first screen).
3. **After the download** / **Après le téléchargement**: the sentence of [Main action](#main-action), large and centered, without title and without steps.
4. **What it does**: no visible title; three real screens of the application overlapping, and the text of the one in front next to them (`docs/branding.md`): copy an item (Ctrl + D, or Ctrl + C), see its price (from poe2scout for currencies and uniques, from the trade site for the rest), its stats and filters, the offers, in a small window over the game.
   - On a computer with a mouse, a click on the card in front opens its screen in a lightbox, larger, with its title, and the visitor goes from one screen to the next inside it (`docs/branding.md`, Components). On a phone, the tap only brings a card in front: two fingers zoom.
5. **What it does on your computer** / **Ce qu'il fait sur votre ordinateur** (not « Safety »: the word would promise what the page can't), a short list, to the left of the questions on a computer and above them on a phone:
   - It watches the clipboard while it runs and keeps only what looks like a Path of Exile 2 item.
   - Ctrl + D sends the game the Ctrl + C of one copy, once per press. It doesn't modify the game nor read its memory.
   - It connects only to poe2scout, the trade site and GitHub. A search on the trade site runs only when the player clicks.
6. **Questions** / **Questions** (owner, 2026-11-06): seven questions, every answer open: nothing folds, no JavaScript. They replace the former blocks « What it needs » and part of « What it does on your computer », so that no text exists twice. Real questions from the streams and GitHub Issues may be added after the launch.
   1. « Is it free? » / « Est-il gratuit ? »: yes, and it asks for no account. Its code is open, and each release is built in public by GitHub Actions, with the checksums of each file.
   2. « Is it finished? » / « Est-il terminé ? »: not yet, it is an alpha (owner, 2026-12-09): it does everything this page describes, but bugs are still possible, and the « Report a bug » / « Signaler un bug » button of the application helps fix them. The application says « alpha » too from its v0.4.0.
   3. « Why does Windows show an alert? » / « Pourquoi Windows affiche-t-il une alerte ? »: it isn't signed for now, « see the code signing policy » between brackets linking to the [code signing policy](#code-signing-policy), so Windows may show a warning at the first launch (about one launch in two in the owner's test of 2026-11-08). If it offers « More info », choose it, then « Run anyway »; if it only offers OK, confirm and start the tool again. To refine with the feedback of players.
   4. « Can my account be at risk? » / « Mon compte risque-t-il quelque chose ? »: the passage below, which the line under the download buttons links to.
   5. « Why must the game run in windowed fullscreen? » / « Pourquoi le jeu doit-il être en plein écran fenêtré ? »: windowed fullscreen or a window both work. In exclusive fullscreen, the game lets no application copy the item or show its price over it.
   6. « Which languages of the game are supported? » / « Quelles langues du jeu sont prises en charge ? »: a game client in English or in French: the tool reads no other language.
   7. « Does it work on macOS or on a console? » / « Fonctionne-t-il sur macOS ou sur console ? »: no. It needs Windows or Linux, 64 bits; on Linux, the game through Proton, and X11 or XWayland.

   The technical claims of these two blocks are checked by the audit of the application (its step 17e) before the page goes live with its buttons.

   **The risk for your account** / **Le risque pour votre compte** (owner, 2026-11-06). No word of « tolerated » or of a legal gap: see [why](docs/external-services.md#grinding-gear-games-terms-and-position).

   > Exile Market looks up offers on the official trade site through an interface Grinding Gear Games doesn't document. Their developer documentation says that working out such an interface goes against their terms of use (section 7i), and those terms allow them to close an account without notice.
   >
   > Asked about tools like this one, Grinding Gear Games answers that it can't comment on their legality, doesn't encourage creating or using them, and can't guarantee that a tool is allowed or will remain allowed (its forum, February 2024).
   >
   > In practice, many players have used tools of this kind for years. That is an observation, not a permission: it can change at any time.
   >
   > Grinding Gear Games doesn't endorse or guarantee any third-party tool: using it is at your own risk. Exile Market is free and comes with no warranty, as its license states. To the extent the law allows, Sylent isn't liable for what may happen to your account.

   > Exile Market cherche les offres sur le site d’échange officiel, par une interface que Grinding Gear Games ne documente pas. Sa documentation pour les développeurs indique que reconstituer une telle interface est contraire à ses conditions d’utilisation (section 7i), et ces conditions lui permettent de fermer un compte sans préavis.
   >
   > Interrogé sur ce type d’outil, Grinding Gear Games répond qu’il ne peut pas se prononcer sur leur légalité, qu’il n’encourage ni leur création ni leur usage, et qu’il ne peut pas garantir qu’un outil est autorisé ou le restera (son forum, février 2024).
   >
   > Dans les faits, de nombreux joueurs utilisent des outils de ce type depuis des années. C’est un constat, pas une autorisation : cela peut changer à tout moment.
   >
   > Grinding Gear Games n’encourage ni ne garantit aucun outil tiers : l’utiliser reste à vos risques. Exile Market est gratuit et fourni sans garantie, comme le prévoit sa licence. Dans les limites permises par la loi, Sylent n’est pas responsable de ce qui pourrait arriver à votre compte.

   The words « developer documentation » link to the official page. The forum reply is cited without a link: its thread names another application in its title.

7. **Help**: a problem goes to GitHub Issues, or to the bug report button of the application.
8. **Footer** (owner, 2026-11-29, step 5k): four headings with their links, side by side on a computer, two by two on a tablet, one under the other on a phone: « Legal » / « Informations légales » (the legal notice, the privacy policy, the code signing policy, « License GPL » / « Licence GPL », linked to the license of the application, `GPL-3.0-or-later`), « Project » / « Projet » (the source code, the patch notes), « Community » / « Communauté » (« Join us on Discord » / « Rejoins-nous sur Discord », the link of [Main action](#main-action), as plain text), « Other tools » / « Autres outils » (Filtersmith, the owner's other tool for Path of Exile 2, its name alone, at `https://filtersmith.sylent.tools/`, `/fr/` from the French pages; in place of Pathweaver, closed, 2026-12-30); then the disclaimer, under it the sentence of the SignPath Foundation (see [Code signing policy](#code-signing-policy)), and the name with « by Sylent » / « par Sylent » under it, a discreet link to sylent.art, at the bottom right. Behind them, the red emblem as a watermark, its center at 82 % of the column of the content (owner, 2026-12-01), 320 px wide, at 6 % (the 10 % chosen first took the red links under 4.5:1 where they cross it, code review), its lower 35 % cut by the bottom of the page on purpose, the same at every width (owner, 2026-11-30, step 5l). The same footer on every page that has one; its layout came from a wireframe (lead A, removed with this step, kept in the Git history), and the mock-up `docs/mockups/footer.html` is its reference.

### Patch notes

« Patch notes » / « Notes de version » (owner, 2026-11-18): what changed in each version of the application, for a player.

- **What a note says**: only what a player notices, the interface first, in plain words and a few lines, simpler than the release notes on GitHub and than the pull requests they come from (owner, 2026-11-18). No technical detail: no names of files or functions, no tags of the game's grammar, nothing about the build. The first version says in a few lines what the tool does, since nothing changed before it.
- **One page**, every version on it, the latest at the top (owner, 2026-11-18), along a timeline (owner, 2026-11-19; the mock-up `docs/mockups/patch-notes.html` is the reference, `docs/branding.md`): on a computer, left of a vertical line with a dot per version, its number as a title (« v0.2.0 »), the date of its release in the language of the page (« November 19, 2026 » / « 19 novembre 2026 »), and the link « Files and checksums » / « Fichiers et sommes de contrôle » to its release on GitHub, which holds its files and its `SHA256SUMS.txt` (the page the update notice of the application opens too); right of the line, its changes. On a phone, the line runs on the left and the number, the date and the link come above the changes. Each version has its own anchor, a link to that place of the page: `/patch-notes/#v0.2.0`. Above the title, a link back to the home page; under it, a lead, shorter on a phone (owner, 2026-11-19).
- **The changes**: one line each, led by its tag, « New », « Changed » or « Fixed » / « Nouveau », « Modifié » or « Corrigé », always in that order within a version, whatever the order of the note, and the sentence after the tag starts with a capital (owner, 2026-11-19). On a phone, the text comes under its tag (owner, 2026-11-19).
- **The disclaimer** stays in the footer, as on every page: the notes don't repeat it (owner, 2026-11-18).
- **The link to the page**: in the header of the home page, of the patch notes and of the legal notice, the number of the latest version, « v0.2.0 », left of the language link. Screen readers hear « v0.2.0, patch notes » / « v0.2.0, notes de version », which starts with the text on the screen, so that a visitor who speaks to their computer can name it (WCAG 2.5.3; owner, 2026-11-20). Each link « Files and checksums » ends with its version for screen readers only, « … of v0.2.0 » / « … de la v0.2.0 », so that the links don't share one name. It is plain text, like the language link beside it. The footer links to the page too, under « Project » (owner, 2026-11-29, step 5k), where a visitor looks for it. The not-found page has no header, so no link.
- **Where the notes come from**: the repository of the application, `docs/patch-notes/en/` and `docs/patch-notes/fr/`, one file per version with its number and date in its front matter, then one line per change, `- **New**: …` (its pull request 260, 2026-11-19). The site reads them at the build and copies nothing (`docs/technical-choices.md`, Patch notes). Only the versions published as releases appear (a tag `v<major>.<minor>.<patch>`, with no pre-release suffix), so a note written before its tag waits for it. At the build, the French text gets the typography of the site: the apostrophe ’ and a non-breaking space before « : », « ; », « ? », « ! » and inside « ».
- **Updates**: the site is rebuilt every night by itself (owner, 2026-11-18), so a new version appears on the page and in the header the next day at the latest, or at once when the owner starts the build by hand. Until then, the download buttons already offer the new version, since they follow the latest release.
- **A version without its French note** appears on the French page with its English note and the line « Cette version n’est pas encore traduite. ». A version without its English note doesn't appear, and the check of the build says so.

### Legal notice

One column: the publisher, the host, a line that leads to the privacy policy, the credits, then a button back to the home page. The headings of its sections are white, and the links of its texts red, white under the pointer, without an underline (owner, 2026-12-01); the privacy policy and the code signing policy follow its layout. See [Contact details and legal information](#contact-details-and-legal-information).

### Privacy policy

« Privacy policy » / « Politique de confidentialité » (step 5l, 2026-11-30): what the application sends and keeps, and what the site counts, in the layout of the legal notice. The SignPath Foundation asks for it, linked from the home page, which is also the download page, and from the code signing policy: a program that sends data to systems it doesn't name must describe it there. Its blocks, checked in the code and in the specifications of the application on 2026-11-30:

- **In short**: no account, no telemetry, no counter, no advertising; nothing is sold or shared; three services, named below.
- **What the application sends**: poe2scout (`api.poe2scout.com`, a public price database), the league and the categories of prices, at launch, when the league changes, then every hour, a copied item priced from these local data without a request; the official trade site (`www.pathofexile.com`, `fr.pathofexile.com`), the search built from the copied item only when the player clicks the search or the refresh, never in the background, and the names of the items and the templates of the stats once a day, without an account or a session cookie; GitHub (`api.github.com`), the latest published version, once at launch, for the update notice. Each request says only the name of the application, its version and the address of its repository (`exile-market/<version> (+https://github.com/sylent-dev/rust-exile-market)`), besides the IP address that any service sees. Each service is followed by a link to its privacy policy: `https://poe2scout.com/privacy` (read on 2026-11-30), the privacy notice of Grinding Gear Games (`https://www.pathofexile.com/legal/terms-of-use-and-privacy-policy`), the privacy statement of GitHub.
- **The bug report**: the application sends nothing itself; it opens in the browser the issue form of GitHub, filled with what the player sees in its preview (the version, the system, the languages, the league, the settings, the last lines of the log, and the item shown if its box is checked), and, from v0.3.1, when the application couldn't read the limits of the trade site, a line « Trade site limits not read: » with what the trade site wrote, nothing about the player (2026-12-09); the player signs in to their own GitHub account and sends it, or not. The log stays on the player's computer: it never holds the texts copied outside the game and writes the home folder `~`; in the report, the names of the other windows become « another window » (code review of step 5l, 2026-11-30: the log itself keeps them).
- **The clipboard**: while it runs, the application reads each copied text, to know whether it is an item of the game; any other text is ignored, neither kept nor written to the log.
- **On your computer only**: the settings (`settings.toml`, `window.ron`), the cache (the prices, the names of the items, the wait and the limits of the trade site, a lock file) and the log.
- **The pages it opens**: some buttons open a page in the browser (the trade site, the release page on GitHub, the Ko-fi page), under the policy of that site.
- **This site**: the statistics of GoatCounter, moved from the legal notice ([Contact details and legal information](#contact-details-and-legal-information)), and GitHub Pages, which logs the IP address of each visitor for security purposes (its documentation, read on 2026-11-30), with a link to the privacy statement of GitHub.
- **Contact**: the issues of the application on GitHub; then the date of the last update of the policy.

### Code signing policy

« Code signing policy » / « Politique de signature de code » (step 5l, 2026-11-30): the page the SignPath Foundation asks of the projects it signs (`../rust-exile-market/docs/code-signing.md`), in the layout of the legal notice.

- **The sentence**, word for word on the English pages: « Free code signing provided by SignPath.io, certificate by SignPath Foundation », « SignPath.io » linked to `https://about.signpath.io` and « SignPath Foundation » to `https://signpath.org`; on the French pages, « Signature de code gratuite fournie par SignPath.io, certificat de la SignPath Foundation », with the same links (owner, 2026-11-30). It also stands under the disclaimer of the footer, on every page that has one, from step 5l on (owner, 2026-11-30), before SignPath has accepted the project: this page says the rest.
- **Until the signature ships**: the signature is being set up with the SignPath Foundation, and the Windows executable of the current version isn't signed yet; no date. The block goes once the first signed release is out.
- **The team**: authors, reviewers and approvers, the three roles held by Sylent alone, linked to `https://github.com/sylent-dev`.
- **How it is signed**: only the Windows executable of the application, built by GitHub Actions from the public repository with its workflow `.github/workflows/release.yml`, never on a personal machine; each signing request approved by hand by an approver; each release with the checksums of its files.
- **The license**: GPL-3.0-or-later, linked to its text.
- **The privacy policy**: a link to it.

### Not-found page

Both languages on one page, one above the other, each with a button to its home page, and a huge 404 as a watermark behind (`docs/branding.md`). It has no link to the other language, and its footer holds the name only.

## URLs and redirects

| URL | Page or redirect |
|---|---|
| `/` | Home page, in English |
| `/fr/` | Home page, in French |
| `/patch-notes/` | Patch notes, in English |
| `/fr/notes-de-version/` | Patch notes, in French |
| `/legal/` | Legal notice, in English |
| `/fr/mentions-legales/` | Legal notice, in French |
| `/privacy-policy/` | Privacy policy, in English |
| `/fr/politique-de-confidentialite/` | Privacy policy, in French |
| `/code-signing-policy/` | Code signing policy, in English |
| `/fr/politique-de-signature/` | Code signing policy, in French |

Each page links to the same page in the other language, without any automatic redirect. A path without a page shows the not-found page, in both languages. There is no former URL to redirect: the placeholder has a single page, at the root.

## Content

- **Languages**: every text of the site exists in English and in French, the legal notice included, and each page shows only its own language. The pages the site links to and doesn't own stay as they are: the release page, the README and the documentation of Grinding Gear Games, in English.
- **Tone**: short and factual, like the application. Plain words for a new player. No superlatives and no exclamation marks.
- **Titles and descriptions**, for the search engines and the link previews:
  - « Exile Market: Path of Exile 2 price checker » / « Exile Market : le prix de vos objets dans Path of Exile 2 »
  - « Copy an item in Path of Exile 2 and see its price in a small window over the game. For Windows and Linux, free and open source. » / « Copiez un objet dans Path of Exile 2 et voyez son prix dans une petite fenêtre par-dessus le jeu. Pour Windows et Linux, gratuit et open source. »
  - Patch notes: « Patch notes · Exile Market » / « Notes de version · Exile Market », like the legal notice (owner, 2026-11-20), and « What changed in each version of Exile Market, the Path of Exile 2 price checker. » / « Ce qui change à chaque version d’Exile Market, le prix de vos objets dans Path of Exile 2. »
- **The disclaimer**, which the developer documentation of Grinding Gear Games asks of every public application (« some form of the following statement »), in the footer of every page. English pages: « This product isn't affiliated with or endorsed by Grinding Gear Games in any way. » French pages: the sentence of the application, alone, « Ce produit n’est ni affilié à Grinding Gear Games ni approuvé par ce studio, de quelque manière que ce soit. » (owner, 2026-11-06: everything translated).
- **The screenshots and the video**, captured on 2026-11-13 from the application after its audit, each in English and in French, the tool and the item in the language of the page: the empty window, the price of a unique ring and the filters of a rare bow, and Headhunter in the video. Nothing was left for the owner to capture, since the page shows no image of the game. The window shows the currency icons of the game, which belong to Grinding Gear Games (`../rust-exile-market/docs/images.md`): the page shows them only there, inside the tool, and no other image of the game.
- **Donations**: one thin line above the header of the home page, of the patch notes (owner, 2026-11-19) and of the legal notice, in both languages: « Exile Market is free. » and the link « Support it on Ko-fi »; « Exile Market est gratuit. » and the link « Soutenez-le sur Ko-fi ». The link leads to the Ko-fi page of the application (step 18 of the application), in English like the other pages the site doesn't own. The not-found page, which holds both languages, has no banner. The donations are free gifts: nothing is paid, nothing is unlocked, and no image or logo of Grinding Gear Games stands near the link. No text says or implies that Grinding Gear Games approves or supports the donations. The legal notice must match them (Contact details and legal information).
- **Links that leave the site** (owner, 2026-11-14): every link to another site opens in a new tab, so that the page stays open: the Ko-fi page, the release page, GitHub, the documentation of Grinding Gear Games, GoatCounter, sylent.art, SignPath. Screen readers hear it at the end of the link, « (opens in a new tab) » / « (s’ouvre dans un nouvel onglet) », and nothing shows on the screen. The download buttons stay in the tab, since they start a file without leaving the page.
- **Not on this version**: clips of the streams, an interest counter, an email list (`backlog.md`).

## Brand assets

From the application (`docs/branding.md`, Brand assets): the emblem, Manrope (SIL Open Font License). Nothing else is missing but the video and the screenshots above.

## Contact details and legal information

- **Identity**: the page and the legal notice say « Sylent » only (owner, 2026-11-14): no name, SIRET, address, phone number or email address, since the SIRET leads to the owner's address in the public register of companies.
- **Publisher**: « Sylent », a natural person publishing on a non-professional basis, whose identity the host holds (LCEN, article 1-1, II; [external services](docs/external-services.md#legal-notice)), and the issues of the project on GitHub to contact them. No director of publication: the article asks for one only of a professional publisher. The donations are revenue of the owner's individual business (owner, 2026-11-14), so the site became professional when it started asking for them: the notice must follow article 1-1, I, with a domiciliation address, as soon as the owner has one (step 5e of `roadmap.md`, [external services](docs/external-services.md#legal-notice)).
- **Host**: GitHub, Inc. (GitHub Pages), its address and phone number.
- **Statistics**, in the [privacy policy](#privacy-policy) since step 5l (2026-11-30), the legal notice leading to it: the site counts its visits with GoatCounter, without a cookie, without storing anything in the browser and without a banner. The policy says what is counted (pages, source of the visit, browser, system, screen size, country), that the counts are anonymous, who hosts them, and where to read GoatCounter's privacy policy. The site has no form and collects nothing else.
- **Contact for players**: GitHub Issues and the bug report button of the application; the site shows no email address or phone number.
- **Credits**: Manrope and Cormorant Garamond, under the SIL Open Font License. Three.js, with its copyright, under the MIT License, linked to its text. Path of Exile and its images belong to Grinding Gear Games.

## Constraints

- The site is static, hosted on GitHub Pages: no server, no server-side redirects.
- Every page has a title, a meta description, the language of its address (`lang`), and is usable at phone width.
- Accessibility: semantic HTML, contrast WCAG AA, keyboard access, reduced motion respected.
- The download works without JavaScript; JavaScript only replaces the buttons with the sentence for macOS or for a phone.
