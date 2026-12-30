# Roadmap

The steps chosen for the site described in [specs.md](specs.md), following [process.md](process.md). Each step is delivered in its own pull request, which checks its box. What is noted and not chosen yet lives in [backlog.md](backlog.md).

## Size of the project

One page (owner's choice on 2026-11-06, process.md, Size the project): short specifications, one wireframe, 2 styles in the mock-up, tokens written straight into `src/styles/tokens.css`, build, launch. The steps are split finely, each with its own pull request: the owner prefers that to larger ones.

## Timeline

The order is: the Windows test of the application, the page on its domain, the tag `v0.1.0`, the first stream with the tool. The tag is aimed between 2026-11-11 and 2026-11-15, and a week later is fine: quality comes before speed (owner, 2026-11-09). The first stream comes around the tag (owner, 2026-11-06). The placeholder stays online until the page goes live on the day of the tag; if the stream comes before the tag, the page goes live first, with « Coming soon » in place of the download buttons.

## Reference

Read only by the steps that need them:

- [Technical choices](docs/technical-choices.md): the stack, the commands and the main designs, with their reasons.
- [Branding](docs/branding.md): the brand assets, the visual identity and every design decision of the mock-up, with the tokens.
- [External services](docs/external-services.md): limits and terms of the services, and the risks accepted by the owner.
- [Roadmap archive](docs/roadmap-archive.md): the detail of the steps done, moved there once their pull request is merged.
- [Backlog](backlog.md): what is noted and not chosen yet, read when the next work is chosen.

## Steps

### Cycle 1: the site online

- [x] **0a. Project setup** ([#4](https://github.com/sylent-dev/exile-market.sylent.tools/pull/4)).
- [x] **0b. Languages** ([#5](https://github.com/sylent-dev/exile-market.sylent.tools/pull/5)).
- [x] **1. Specifications** ([#6](https://github.com/sylent-dev/exile-market.sylent.tools/pull/6)).
- [x] **2. Wireframe** ([#7](https://github.com/sylent-dev/exile-market.sylent.tools/pull/7)).
- [x] **3. Mock-up** ([#8](https://github.com/sylent-dev/exile-market.sylent.tools/pull/8), [#9](https://github.com/sylent-dev/exile-market.sylent.tools/pull/9)).
- [x] **4a. Skeleton and deployment** ([#10](https://github.com/sylent-dev/exile-market.sylent.tools/pull/10)).
- [x] **4b. The simple pages** ([#11](https://github.com/sylent-dev/exile-market.sylent.tools/pull/11)).
- [x] **4c. The home page, still** ([#12](https://github.com/sylent-dev/exile-market.sylent.tools/pull/12)).
- [x] **4d. The light motion** ([#13](https://github.com/sylent-dev/exile-market.sylent.tools/pull/13)).
- [x] **4e. The video** ([#14](https://github.com/sylent-dev/exile-market.sylent.tools/pull/14)).
- [x] **4f. The burst and the statistics** ([#15](https://github.com/sylent-dev/exile-market.sylent.tools/pull/15)).
- [x] **4g. The icon** ([#16](https://github.com/sylent-dev/exile-market.sylent.tools/pull/16)).
- [x] **5a. The final images** ([#21](https://github.com/sylent-dev/exile-market.sylent.tools/pull/21)).
- [x] **5b. The site on its domain** ([#22](https://github.com/sylent-dev/exile-market.sylent.tools/pull/22)).
- [x] **5b2. The legal notice without personal details** ([#23](https://github.com/sylent-dev/exile-market.sylent.tools/pull/23)).
- [x] **5b3. The new username** ([#24](https://github.com/sylent-dev/exile-market.sylent.tools/pull/24)).
- [x] **5c. The downloads open** ([#25](https://github.com/sylent-dev/exile-market.sylent.tools/pull/25)).
- [x] **Fix. The border of the buttons under the pointer** ([#26](https://github.com/sylent-dev/exile-market.sylent.tools/pull/26)).
- [x] **5d. The donation banner** ([#27](https://github.com/sylent-dev/exile-market.sylent.tools/pull/27)).
- [x] **5d2. External links in a new tab** ([#28](https://github.com/sylent-dev/exile-market.sylent.tools/pull/28)).
- [ ] **5e. The professional legal notice**: once the domiciliation address has come through (requested by the owner on 2026-11-14), the legal notice follows article 1-1, I, since the donations are revenue of the owner's individual business: the publisher as a professional, the domiciliation address and the other items of I, without the owner's home address, checked again on Légifrance; `specs.md` (Contact details and legal information) and `docs/external-services.md` (Legal notice) follow. The privacy policy of step 5l names then the controller of the data, the rights of the visitors and the CNIL (code review of 5l, 2026-11-30). Tools: specifications, build.
- [x] **5f. The screens in a lightbox** ([#29](https://github.com/sylent-dev/exile-market.sylent.tools/pull/29)).
- [x] **5g. The video: click to pause, and in the lightbox** ([#30](https://github.com/sylent-dev/exile-market.sylent.tools/pull/30)).
- [x] **Fix. A card of the deck lost after the lightbox** ([#31](https://github.com/sylent-dev/exile-market.sylent.tools/pull/31)).
- [x] **5h. The patch notes** ([#33](https://github.com/sylent-dev/exile-market.sylent.tools/pull/33), [#34](https://github.com/sylent-dev/exile-market.sylent.tools/pull/34), [#35](https://github.com/sylent-dev/exile-market.sylent.tools/pull/35), [#36](https://github.com/sylent-dev/exile-market.sylent.tools/pull/36)).
- [x] **5i. Join us on Discord** ([#41](https://github.com/sylent-dev/exile-market.sylent.tools/pull/41)).
- [x] **5j. Stylelint 18** ([#43](https://github.com/sylent-dev/exile-market.sylent.tools/pull/43)).
- [x] **5k. The footer by category** ([#45](https://github.com/sylent-dev/exile-market.sylent.tools/pull/45)).
- [x] **5l. The code signing policy and the privacy policy** ([#46](https://github.com/sylent-dev/exile-market.sylent.tools/pull/46)).
- [x] **Fix. The watermark on a wide screen, and the links of the legal pages** ([#47](https://github.com/sylent-dev/exile-market.sylent.tools/pull/47)): the watermark of the footer placed on the column of the content, the links of the sentence of SignPath without an underline, the headings of the legal pages white and their links red (owner, 2026-12-01).
- [x] **5n. The alpha, and the limits in the bug report** ([#51](https://github.com/sylent-dev/exile-market.sylent.tools/pull/51)): the question « Is it finished? », an alpha (owner, 2026-12-09); the line « Trade site limits not read: » of v0.3.1 in the privacy policy, for the application to the SignPath Foundation. The links of the answers red, white under the pointer, without an underline (owner, 2026-12-09), and every red link of the site in one class, `red-links` (code review).
- [x] **Fix. Filtersmith in the footer** (owner, 2026-12-30): the website of Pathweaver closes, and Filtersmith takes its place under « Other tools ».
- [ ] **5m. The download for macOS**: Grinding Gear Games announced on 2026-12-05 a Mac client of Path of Exile 2 with 1.0 on 2026-12-11, standalone and on Steam, for macOS Ventura 13 or later on an Apple M1 Pro, M2 or later ([forum, thread 4022317](https://www.pathofexile.com/forum/view-thread/4022317)); the owner wants a macOS download on the page (2026-12-06). It depends on the application (Needed in rust-exile-market, below): until a macOS build is tested with the real Mac client, the page keeps « Exile Market isn't available on macOS », which stays true. Then: a third button in the download area, where a Mac sees that sentence today; the question « Does it work on macOS or on a console? »; a guided tutorial to open the application despite Gatekeeper, since it won't be signed by Apple (owner, 2026-12-06), its screens captured on a Mac by the tester; the requirements (Apple Silicon); the code signing policy (only the Windows executable is signed); the privacy policy where macOS differs (the folder of the log). The order decided by the owner on 2026-12-06, without hurry: first the signature of the Windows executable (step 21a of the application) and step 5e; then an exploration of what the application can offer the players of a Mac, Gatekeeper included (in the application's repository, its own session), with a tester on a Mac, since the owner has none (a friend, maybe); this step only once the exploration has a tested build. To settle at its start: whether the Intel archive stays, since the game asks for Apple Silicon; the order of the three buttons, and whether the detected system comes first. Tools: specifications, wireframe (the download area with three buttons, owner, 2026-12-06), mock-up, build, code review.
- [ ] **6. Retrospective**: the lessons in `process.md` (and in the template when they apply to every website), the backlog sorted, the memory moved to the files. To talk over with the owner: the table of a code review summary and its priority column (`CLAUDE.md`, Code review), found missing on 2026-11-09, and carrying that rule to the template; the template `sylent-dev/ts-astro-static-website-template` still naming `aunimhsn`: its branch `docs/new-username` is pushed, its pull request to open once its pull request 14 is merged (2026-11-14); making the capture and the render of the videos a skill, to refine then (owner, 2026-11-09); the Launch of `process.md`, written for an apex domain: a subdomain takes one `CNAME` without the proxy of Cloudflare, GitHub asks for the custom domain before the DNS record, and a certificate that doesn't start after several minutes starts once the domain is removed and set again (2026-11-13). Tool: retrospective.

The steps may be split into sub-steps when a pull request grows too large. When no step is left, Claude Code proposes the next items of the backlog to the owner.

## Needed in rust-exile-market

Done in the application's repository, before its tag, and not by a pull request here:

- The copy to the system clipboard (Copy whisper, Copy the log of the bug report), found broken on 2026-11-06: fixed by its pull requests 174 and 175, the paste check of the owner left to the Windows guides of its step 17f.
- The icon chosen at step 4g of this page, before the tag: its step 17a2 (`roadmap.md` of the application), so that a player finds the same icon in the taskbar.
- The Windows alert test, on a fresh download of the release archive, reading the state of Smart App Control: on 2026-11-06, the first launch showed a dialog with only an OK button (blocked because the publisher couldn't be verified, Microsoft will review the application), and the second launch ran normally. The cause is unknown; the page says only what is observed (`specs.md`, Why does Windows show an alert?). Done by the owner on 2026-11-08: the alert shows about one time in two; to refine with the feedback of players.
- Two improvements decided by the owner on 2026-11-06, not blockers, to write in its roadmap: the name of the orb under the pointer in the price block (step 21, with a wireframe and a mock-up first); a setting to close Exile Market when Path of Exile 2 closes (step 19, off by default, acting only once the game has been seen running, written to the log, the case of a crash or of a restart for a patch decided then).
- **A blocker of the tag**: every `aunimhsn` replaced by `sylent-dev` (`Cargo.toml`, `src/update.rs`, `src/http.rs`, `src/bug_report/`, `src/window_error.rs`, the User-Agent of `tools/exchange-icons/` and `tools/game-data/`, the documentation), since a binary keeps the addresses it was built with and the redirects from the former name end once someone claims it.
- Archives with a stable name, `exile-market-windows-x64.zip` and `exile-market-linux-x64.tar.gz`, so that the buttons of the page link to `releases/latest/download/<name>` (`src/lib/application.ts`): done by its pull request 230, merged on 2026-11-13.
- Step 17b of its roadmap still says a VPS with Coolify: the page is on GitHub Pages.
- Its specifications say the owner has no Windows: the owner now tests on a Windows laptop.
- **macOS**, an exploration after the signature of the Windows executable, before the page offers it (step 5m; owner, 2026-12-06): the hotkey on macOS, which has none since the game had no Mac client (its specifications, 2026-11-01); a test with the real Mac client on Apple Silicon (the permissions macOS asks to read the keys and send Ctrl + C, the window over the game); what Gatekeeper shows for an unsigned and unnotarized download, and how a player opens it anyway; whether the Intel archive (`exile-market-macos-x64.tar.gz`) stays, since the game asks for an Apple M1 Pro, M2 or later; `exile-market-macos-arm64.tar.gz` is already published under a stable name. For Gatekeeper (owner, 2026-12-06): no signature from Apple for now, and a guided tutorial to open the application anyway; the Developer ID of the Apple Developer Program (99 USD a year, with a notarization that can run from Linux in CI, `rcodesign`) only if the players of a Mac become many: the share of macOS in the visits of GoatCounter, their requests, and the donations.
- `v0.1.0` published as a normal release, never a pre-release, since `releases/latest` skips them: confirmed by the owner on 2026-11-13.
- Its README (step 17d) states the risk for the account with the same words as the page (`specs.md`, The risk for your account), and the audit (step 17e) reads Ctrl + D against the macro rules of the developer documentation.
- The patch notes of the site (step 5h of this page), one note per version and language in `docs/patch-notes/en/` and `docs/patch-notes/fr/`: done by its pull request 260, merged on 2026-11-19, with the notes of v0.1.0 to v0.2.0; a new note at each release.
- A check of the format of the patch notes in its CI (front matter, `- **Tag**: text` lines, known tags, a real date), the same as `src/lib/patch-notes.ts` here: a note that doesn't follow it fails the build of this site, and with it the CI of every pull request here (code review of step 5h4a, 2026-11-20).
- The words « Code signing policy » with a link to `https://exile-market.sylent.tools/code-signing-policy/`, and the sentence of the SignPath Foundation, in its README and the notes of its releases, since SignPath asks it of every download page (code review of step 5l, 2026-11-30); with its step 21a.
- The launch plan is only in Claude Code's memory: write it as a document there, with the steps and without the names of the streamers.
