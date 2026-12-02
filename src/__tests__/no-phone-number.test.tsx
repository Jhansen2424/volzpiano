/**
 * The owner asked (Dec 2, 2026) that his phone number stay off the website,
 * ads and public listings. Families book a free call or email instead.
 *
 * This scans everything the site serves or renders (pages, components, lib
 * data, blog content and /public text files) for a US phone number or a tel:
 * link, so a number can't creep back in through a page edit or a blog post.
 */
import * as fs from "fs";
import * as path from "path";

const ROOT = path.join(__dirname, "..", "..");
const DIRS = ["src/app", "src/lib", "src/content", "public"];
const TEXT = /\.(tsx?|json|txt|md|html|xml)$/;
// 385-482-0122, (385) 482-0122, 385.482.0122, 3854820122, +1 385 482 0122 …
const PHONE = /(?<![\d$.,])(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}(?!\d)|\b385\d{7}\b|tel:/;

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return files(p);
    return TEXT.test(e.name) ? [p] : [];
  });
}

describe("no phone number on the site", () => {
  const all = DIRS.flatMap((d) => files(path.join(ROOT, d)));

  it("scans a real set of files", () => {
    expect(all.length).toBeGreaterThan(50);
  });

  it.each(all.map((f) => [path.relative(ROOT, f)]))("%s has no phone number or tel: link", (rel) => {
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const m = src.match(PHONE);
    if (m) throw new Error(`${rel} contains "${m[0]}"`);
  });
});
