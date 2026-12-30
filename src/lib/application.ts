// The addresses of the application, in one place: the footer reads them, the download buttons too.
export const repository = "https://github.com/sylent-dev/rust-exile-market";
export const issues = `${repository}/issues`;
export const releases = `${repository}/releases`;
// The license of the application, its release workflow and the GitHub account of its owner: the
// footer and the code signing policy link to them.
export const license = `${repository}/blob/main/LICENSE`;
export const releaseWorkflow = `${repository}/blob/main/.github/workflows/release.yml`;
export const ownerAccount = "https://github.com/sylent-dev";

// The archives of the latest release, under names that never change from one version to the next
// (roadmap.md, Needed in rust-exile-market).
const latest = `${releases}/latest/download`;
export const downloads = {
  windows: `${latest}/exile-market-windows-x64.zip`,
  linux: `${latest}/exile-market-linux-x64.tar.gz`,
};

// The single setting of the download area: « Coming soon » as long as it is false, the buttons once
// the tag v0.1.0 is out and its archives answer at the addresses above (specs.md, Main action).
export const downloadsOpen: boolean = true;

// The donation page of the application (its step 18): Ko-fi, under the name « Sylent ».
export const donationPage = "https://ko-fi.com/sylentdev";

// The banner above the header links to it while this is true (docs/external-services.md, Legal
// notice, for the notice it calls for).
export const donationsOpen: boolean = true;

// The Discord server « Sylent », the owner's server for their tools of Path of Exile 2: an invite to
// its channel #em-help that never expires (checked on 2026-11-28; docs/external-services.md,
// Discord). The download area and the footer link to it.
export const discordInvite = "https://discord.gg/nYRxbNankS";

// The owner's other tool for Path of Exile 2, under « Other tools » in the footer, in the language
// of the page (owner, 2026-11-29, then Filtersmith in place of Pathweaver, closed, 2026-12-30;
// CLAUDE.md names the owner's own tools as the exception to naming no other application).
export const filtersmith = {
  en: "https://filtersmith.sylent.tools/",
  fr: "https://filtersmith.sylent.tools/fr/",
} as const;
