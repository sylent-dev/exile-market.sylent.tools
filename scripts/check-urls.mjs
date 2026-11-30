// Checks the addresses of the built site (dist/) that no link shows, which linkinator can't see:
// - every former address of src/data/urls.json still resolves: a page for those of `pages`, a
//   redirect to the page given in `redirects`, which exists (and its anchor, if any), and the
//   not-found page for those of `dropped`;
// - the not-found page is built, and holds both languages with a link to each home page, since
//   GitHub Pages serves a single one and no link leads to it;
// - the sitemap lists only pages that exist, no redirect;
// - every page has the Open Graph tags of its own title and canonical link, and an image built
//   in the site;
// - every page holds the statistics script on the real domain, and none in the preview;
// - every page says the language of its address, gives the address of both languages to the search
//   engines (hreflang), and links to the other language, each page pointing back to the other;
// - every GitHub link leads to the repository of src/lib/application.ts or to an address of
//   `otherGithubLinks` (the credits, the owner's account): linkinator skips the external links, so
//   an account renamed and claimed by someone else would go unnoticed;
// - every link to another site opens in a new tab and says so to screen readers, in the language
//   of the page (src/lib/external-link.ts), except the download buttons, which start a file;
// - every page but the not-found one shows what the SignPath Foundation asks of the home page and
//   the download page (specs.md, Code signing policy): its sentence, word for word in English,
//   with its two links, and the links to the privacy policy and the code signing policy.
// Run after `npm run build`, or on a build under a base: `node scripts/check-urls.mjs <folder> <base>`.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import notFoundEn from "../src/content/en/not-found.json" with { type: "json" };
import notFoundFr from "../src/content/fr/not-found.json" with { type: "json" };
import urls from "../src/data/urls.json" with { type: "json" };
import uiEn from "../src/i18n/en.json" with { type: "json" };
import uiFr from "../src/i18n/fr.json" with { type: "json" };

const [dist = "dist", base = ""] = process.argv.slice(2);

/** The repository of the application, read from the one place that holds it. */
const repository = readFileSync("src/lib/application.ts", "utf8").match(
  /export const repository = "([^"]+)"/,
)?.[1];
if (!repository) throw new Error("no repository in src/lib/application.ts");
/** The GitHub account of the owner, named in the code signing policy, read from the same file. */
const ownerAccount = readFileSync("src/lib/application.ts", "utf8").match(
  /export const ownerAccount = "([^"]+)"/,
)?.[1];
if (!ownerAccount) throw new Error("no ownerAccount in src/lib/application.ts");
/** The GitHub links of the site that don't lead to the application: the credits, the owner. */
const otherGithubLinks = [
  "https://github.com/mrdoob/three.js/blob/dev/LICENSE",
  ownerAccount,
];

/** What a screen reader hears at the end of a link to another site, in each language. */
const newTabNotes = { en: uiEn.newTab, fr: uiFr.newTab };

/** The links of a page to another site that don't open in a new tab, announced. */
const newTabErrors = (file, html, siteOrigin) => {
  const lang = html.match(/<html[^>]* lang="([^"]+)"/)?.[1];
  const note = `(${newTabNotes[lang]})`;
  const found = [];
  for (const [, attributes, text] of html.matchAll(
    /<a\b([^>]*)>([\s\S]*?)<\/a>/g,
  )) {
    const link = attributes.match(/href="(https?:\/\/[^"]+)"/)?.[1];
    if (!link || new URL(link).origin === siteOrigin) continue;
    if (link.includes("/releases/latest/download/")) continue;
    const opensNewTab =
      / target="_blank"/.test(attributes) && / rel="noopener"/.test(attributes);
    // The note ends the link, hidden from the screen: screen readers only hear it.
    const hiddenNote = `<span class="visually-hidden"> ${note}</span>`;
    if (!opensNewTab || !text.trim().endsWith(hiddenNote)) {
      found.push(
        `${file}: ${link} must open in a new tab and end with « ${note} » for screen readers only`,
      );
    }
  }
  return found;
};

/** The file that GitHub Pages serves for a URL path, as written by Astro. */
const fileOf = (path) => join(dist, path, "index.html");

/** Whether a built page is a redirect page. */
const isRedirect = (html) => /http-equiv=["']?refresh/i.test(html);

/**
 * The path a redirect page leads to, or null for a regular page. Fails on a redirect whose
 * target can't be read, rather than taking it for a page.
 */
const redirectOf = (html) => {
  if (!isRedirect(html)) return null;
  const target = html.match(/content=["']?\d+\s*;\s*url=([^"'\s>]+)/i)?.[1];
  if (!target) throw new Error("a redirect page without a readable target");
  return target;
};

const errors = [];
const expected = new Map([
  ...urls.pages.map((path) => [path, null]),
  ...Object.entries(urls.redirects),
]);

for (const [url, destination] of expected) {
  const file = fileOf(url);
  if (!existsSync(file)) {
    errors.push(`${url}: no page in ${dist}/`);
    continue;
  }
  let target;
  try {
    target = redirectOf(readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(`${url}: ${error.message}`);
    continue;
  }
  if (target === null) {
    if (destination !== null) {
      errors.push(`${url}: a page, instead of a redirect to ${destination}`);
    }
    continue;
  }
  const { pathname, hash } = new URL(target, "https://example.com");
  const path = pathname.startsWith(`${base}/`)
    ? `${pathname.slice(base.length)}${hash}`
    : null;
  if (path !== destination) {
    errors.push(
      `${url}: redirects to ${target}, instead of ` +
        (destination ? `${base}${destination}` : "a page"),
    );
    continue;
  }
  const page = fileOf(pathname.slice(base.length));
  if (!existsSync(page)) {
    errors.push(`${url}: redirects to ${target}, which doesn't exist`);
  } else if (
    hash &&
    !readFileSync(page, "utf8").includes(`id="${hash.slice(1)}"`)
  ) {
    errors.push(`${url}: redirects to ${target}, whose anchor doesn't exist`);
  }
}

for (const url of urls.dropped) {
  if (existsSync(fileOf(url))) errors.push(`${url}: dropped, but built`);
}

if (!existsSync(join(dist, "404.html"))) errors.push("404.html: not built");

/** The content of an Open Graph tag, as Astro writes it. */
const meta = (html, property) =>
  html.match(new RegExp(`<meta property="${property}" content="([^"]*)"`))?.[1];

/** The address given for a language by the hreflang links of a page. */
const hreflang = (html, language) =>
  html.match(
    new RegExp(`<link rel="alternate" hreflang="${language}" href="([^"]*)"`),
  )?.[1];

/** The page built at an absolute address of the site. */
const pageAt = (url) => {
  const file = fileOf(new URL(url).pathname.slice(base.length));
  return existsSync(file) ? readFileSync(file, "utf8") : null;
};

/** Checks the language of a page, its hreflang links and its link to the other language. */
const languageErrors = (file, html, canonical) => {
  const path = new URL(canonical).pathname.slice(base.length);
  const lang = path.startsWith("/fr/") ? "fr" : "en";
  const other = lang === "fr" ? "en" : "fr";
  if (!html.includes(`<html lang="${lang}"`)) {
    errors.push(`${file}: the address asks for lang="${lang}"`);
  }
  if (hreflang(html, lang) !== canonical) {
    errors.push(`${file}: its hreflang ${lang} isn't its own address`);
  }
  if (hreflang(html, "x-default") !== hreflang(html, "en")) {
    errors.push(`${file}: x-default isn't the English page`);
  }
  const twinUrl = hreflang(html, other);
  const twin = twinUrl && pageAt(twinUrl);
  if (!twin) {
    errors.push(`${file}: hreflang ${other} ${twinUrl} is not built`);
    return;
  }
  if (hreflang(twin, lang) !== canonical) {
    errors.push(`${file}: ${twinUrl} doesn't point back to it`);
  }
  const twinPath = new URL(twinUrl).pathname;
  if (!html.includes(`<a href="${twinPath}" hreflang="${other}"`)) {
    errors.push(`${file}: no link to ${twinPath}`);
  }
};

/** The sentence of the SignPath Foundation, as its terms write it, and its translation. */
const signpathSentences = {
  en: "Free code signing provided by SignPath.io, certificate by SignPath Foundation",
  fr: "Signature de code gratuite fournie par SignPath.io, certificat de la SignPath Foundation",
};
/** The privacy policy and the code signing policy, as src/lib/i18n.ts routes them. */
const policyPaths = {
  en: ["/privacy-policy/", "/code-signing-policy/"],
  fr: ["/fr/politique-de-confidentialite/", "/fr/politique-de-signature/"],
};

/** Checks the sentence of SignPath, its links and the links to the two policies. */
const signingErrors = (file, html) => {
  const lang = file.startsWith("fr/") ? "fr" : "en";
  const text = html
    .replace(/<span class="visually-hidden">.*?<\/span>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ");
  if (!text.includes(signpathSentences[lang])) {
    errors.push(`${file}: no sentence of SignPath`);
  }
  for (const link of ["https://about.signpath.io", "https://signpath.org"]) {
    if (!html.includes(`<a href="${link}"`)) {
      errors.push(`${file}: no link to ${link}`);
    }
  }
  for (const path of policyPaths[lang]) {
    if (!html.includes(`href="${base}${path}"`)) {
      errors.push(`${file}: no link to ${base}${path}`);
    }
  }
};

/** Checks that the not-found page holds both languages, with a link to each home page. */
const notFoundErrors = (file, html) => {
  if (!html.includes(`<html lang="en"`)) {
    errors.push(`${file}: not in English first`);
  }
  if (!html.includes(notFoundEn.heading)) {
    errors.push(`${file}: no English text`);
  }
  if (!html.includes(`lang="fr"`) || !html.includes(notFoundFr.heading)) {
    errors.push(`${file}: no French text marked lang="fr"`);
  }
  for (const home of ["/", "/fr/"]) {
    if (!html.includes(`href="${base}${home}"`)) {
      errors.push(`${file}: no link to ${base}${home}`);
    }
  }
};

const redirectPages = new Set();
const htmlFiles = readdirSync(dist, { recursive: true }).filter((file) =>
  file.endsWith(".html"),
);
for (const file of htmlFiles) {
  const html = readFileSync(join(dist, file), "utf8");
  if (isRedirect(html)) {
    redirectPages.add(file);
    continue;
  }
  // Only the real domain is counted, on every page; a build under a base is the preview.
  if (html.includes("data-goatcounter=") !== (base === "")) {
    errors.push(`${file}: the statistics must count the real domain only`);
  }
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (meta(html, "og:title") !== title) {
    errors.push(`${file}: og:title differs from the title`);
  }
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (meta(html, "og:url") !== canonical) {
    errors.push(`${file}: og:url differs from the canonical link`);
  }
  const image = meta(html, "og:image");
  const imagePath = image && new URL(image).pathname;
  if (
    !imagePath?.startsWith(`${base}/`) ||
    !existsSync(join(dist, imagePath.slice(base.length)))
  ) {
    errors.push(`${file}: og:image ${image} is not built`);
  }
  for (const [, link] of html.matchAll(
    /href="(https:\/\/github\.com\/[^"]*)"/g,
  )) {
    if (!link.startsWith(repository) && !otherGithubLinks.includes(link)) {
      errors.push(`${file}: ${link} leads outside ${repository}`);
    }
  }
  if (image) errors.push(...newTabErrors(file, html, new URL(image).origin));
  if (file === "404.html") notFoundErrors(file, html);
  else {
    languageErrors(file, html, canonical);
    signingErrors(file, html);
  }
}

// The sitemap lists pages that exist, and no redirect or not-found page.
const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const { pathname } = new URL(loc);
  const file = join(pathname.slice(base.length), "index.html").replace(
    /^\//,
    "",
  );
  if (!existsSync(join(dist, file))) {
    errors.push(`sitemap.xml: ${loc} has no page`);
  } else if (redirectPages.has(file)) {
    errors.push(`sitemap.xml: ${loc} is a redirect`);
  }
}

if (errors.length > 0) {
  console.error(`Addresses that don't resolve:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(
  `${expected.size} former addresses, ${urls.dropped.length} dropped ones and ` +
    `${htmlFiles.length} built pages are right in ${dist}/.`,
);
