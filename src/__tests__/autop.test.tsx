import { autoParagraphs } from "@/lib/autop";
import { splitAfterIntro } from "@/app/components/UtahCallout";

describe("autoParagraphs (WordPress-style paragraphs for imported posts)", () => {
  it("wraps blank-line-separated loose text in <p>", () => {
    const out = autoParagraphs("<h2>Title</h2>\n<a href=\"#toc\">Jump</a>\n\nFirst para.\n\nSecond para.");
    expect(out).toContain("<p>First para.</p>");
    expect(out).toContain("<p>Second para.</p>");
    expect(out.startsWith("<h2>Title</h2>")).toBe(true);
  });

  it("leaves existing blocks alone and never wraps inside an open list", () => {
    const html = "<p>Already wrapped.</p>\n\n<ul>\n<li>One</li>\n\n<li>Two</li>\n</ul>\n\nAfter list.";
    const out = autoParagraphs(html);
    expect(out).toContain("<p>Already wrapped.</p>");
    expect(out).not.toContain("<p><p>");
    expect(out).not.toContain("<p><li>");
    expect(out).toContain("<p>After list.</p>");
  });

  it("returns content without blank lines unchanged", () => {
    expect(autoParagraphs("<p>a</p><p>b</p>")).toBe("<p>a</p><p>b</p>");
  });
});

describe("splitAfterIntro (Utah box placement)", () => {
  it("splits after the second top-level paragraph", () => {
    const [head, tail] = splitAfterIntro("<p>One.</p><p>Two.</p><h2>Next</h2><p>Three.</p>")!;
    expect(head).toBe("<p>One.</p><p>Two.</p>");
    expect(tail).toBe("<h2>Next</h2><p>Three.</p>");
  });

  it("never splits inside a list", () => {
    const res = splitAfterIntro("<ul><li><p>In list.</p></li></ul><p>After.</p><p>Again.</p>");
    expect(res![0]).toBe("<ul><li><p>In list.</p></li></ul><p>After.</p><p>Again.</p>");
  });

  it("returns null when there is no top-level paragraph", () => {
    expect(splitAfterIntro("<div><p>Inside.</p></div>")).toBeNull();
  });
});
