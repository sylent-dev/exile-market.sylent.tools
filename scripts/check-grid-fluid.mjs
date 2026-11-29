// Checks the red fluid of the grids (src/lib/grid-fluid.ts) in the Chromium of Playwright, on
// every page with a grid of the built site (dist/):
// - each grid gets its canvas, laid over it: the layer covers the box of its grid;
// - a mouse that moves over a grid lights some of its lines, on every grid of the page;
// - a finger lights nothing;
// - with reduced motion, no grid gets a canvas.
// Run after `npm run build`: `node scripts/check-grid-fluid.mjs [dist]`.
import { chromium } from "playwright";
import urls from "../src/data/urls.json" with { type: "json" };
import { serveDist } from "./serve-dist.mjs";

const [dist = "dist"] = process.argv.slice(2);
const server = await serveDist(dist);
const browser = await chromium.launch();
const errors = [];

/* global document, PointerEvent */
// The same grids as src/lib/grid-fluid.ts (gridHosts), the footer included.
const hosts = ".grid-zone, .grid-band, .grid-footer";

/** Whether the canvas of the grid `index` of the page has any pixel that isn't transparent. */
const lit = (page, index) =>
  page.evaluate(
    ([hosts, index]) => {
      const host = document.querySelectorAll(hosts)[index];
      const canvas = host.querySelector(":scope > .grid-fluid canvas");
      const { data } = canvas
        .getContext("2d")
        .getImageData(0, 0, canvas.width, canvas.height);
      for (let i = 3; i < data.length; i += 4) if (data[i] > 0) return true;
      return false;
    },
    [hosts, index],
  );

/**
 * The grids whose layer of the fluid doesn't cover their box: a layer placed against another
 * box (a host that isn't positioned) lights another part of the page.
 */
const misplaced = (page) =>
  page.evaluate((hosts) => {
    const near = (a, b) => Math.abs(a - b) <= 1;
    return [...document.querySelectorAll(hosts)].flatMap((host, index) => {
      const layer = host.querySelector(":scope > .grid-fluid");
      if (!layer) return [`grid ${index + 1} has no layer`];
      const grid = host.getBoundingClientRect();
      const box = layer.getBoundingClientRect();
      // The layer may run above its grid (--grid-overrun) and end before its bottom (the patch
      // notes, whose grid fades out), but never beside it, below it or out of it.
      const covers =
        near(box.left, grid.left) &&
        near(box.right, grid.right) &&
        box.top <= grid.top + 1 &&
        box.bottom > grid.top &&
        box.bottom <= grid.bottom + 1;
      return covers ? [] : [`the layer of grid ${index + 1} doesn't cover it`];
    });
  }, hosts);

/** Waits until the canvas of a grid is dark again, so that a sweep lights it on its own. */
const dark = async (page, index) => {
  for (let tries = 0; tries < 60 && (await lit(page, index)); tries += 1) {
    await page.waitForTimeout(100);
  }
};

/** Moves a pointer across the middle of a grid, in sight. */
const sweep = async (page, grid, move) => {
  await grid.scrollIntoViewIfNeeded();
  const box = await grid.boundingBox();
  const y = box.y + Math.min(box.height / 2, 120);
  for (let i = 0; i <= 12; i += 1) {
    await move(box.x + 300 + i * 30, Math.max(1, y));
    await page.waitForTimeout(16);
  }
  await page.waitForTimeout(100);
};

// The pages, and the not-found page, which no link leads to.
for (const path of [...urls.pages, "/404.html"]) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  await page.goto(server.origin + path);
  const grids = page.locator(hosts);
  const count = await grids.count();
  if (count === 0) {
    await page.close();
    continue;
  }
  const layers = await page.locator(".grid-fluid canvas").count();
  if (layers !== count) {
    errors.push(`${path}: ${count} grids and ${layers} canvases of the fluid`);
  }
  for (const error of await misplaced(page)) errors.push(`${path}: ${error}`);

  // A finger first, on the first grid, while nothing is lit yet.
  await sweep(page, grids.first(), (x, y) =>
    page.evaluate(
      ([x, y]) =>
        document.dispatchEvent(
          new PointerEvent("pointermove", {
            pointerType: "touch",
            clientX: x,
            clientY: y,
            bubbles: true,
          }),
        ),
      [x, y],
    ),
  );
  if (await lit(page, 0)) errors.push(`${path}: a finger lights the grid`);

  for (let index = 0; index < count; index += 1) {
    await grids.nth(index).scrollIntoViewIfNeeded();
    await dark(page, index);
    await sweep(page, grids.nth(index), (x, y) => page.mouse.move(x, y));
    if (!(await lit(page, index))) {
      errors.push(`${path}: the mouse lights no line of grid ${index + 1}`);
    }
  }
  await page.close();

  const still = await browser.newPage({ reducedMotion: "reduce" });
  await still.goto(server.origin + path);
  if ((await still.locator(".grid-fluid").count()) > 0) {
    errors.push(`${path}: the fluid is there with reduced motion`);
  }
  await still.close();
}

await browser.close();
server.close();
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  "The fluid runs on every grid under a mouse, and never with reduced motion.",
);
