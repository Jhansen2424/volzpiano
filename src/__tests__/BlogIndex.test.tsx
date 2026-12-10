import { render, screen, fireEvent } from "@testing-library/react";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

// Mock IntersectionObserver
beforeAll(() => {
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    root = null;
    rootMargin = "";
    thresholds = [];
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;

  // Mock scrollIntoView (not available in jsdom)
  Element.prototype.scrollIntoView = jest.fn();
});

// Dynamic import to avoid issues with the large posts array
import BlogIndexPage from "../app/blog/page";
import BlogIndexPageN, { generateStaticParams } from "../app/blog/page/[page]/page";
import { getIndexPosts } from "../app/blog/index-posts";
import { blogPageCount } from "@/lib/blog-pages";

describe("BlogIndexPage", () => {
  it("renders the hero heading", () => {
    render(<BlogIndexPage />);
    // "Blog" appears in many places; check the hero h1 specifically
    const h1 = document.querySelector("h1");
    expect(h1).toBeInTheDocument();
    expect(h1?.textContent).toContain("Blog");
  });

  it("renders the search input", () => {
    render(<BlogIndexPage />);
    expect(screen.getByPlaceholderText("Search articles...")).toBeInTheDocument();
  });

  it("renders filter tag buttons including All", () => {
    render(<BlogIndexPage />);
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
  });

  it("renders at most 12 post cards (pagination)", () => {
    render(<BlogIndexPage />);
    const readLinks = screen.getAllByText("Read article");
    expect(readLinks.length).toBeLessThanOrEqual(12);
  });

  it("renders pagination as real links crawlers can follow", () => {
    render(<BlogIndexPage />);
    const nav = screen.getByRole("navigation", { name: "Blog pages" });
    expect(nav).toBeInTheDocument();
    // Page 1: Prev is inert, Next and the page numbers are links to /blog/page/N.
    expect(screen.getByText("Prev").closest("[aria-disabled]")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute("href", "/blog/page/2#posts");
    expect(screen.getByRole("link", { name: "Page 2" })).toHaveAttribute("href", "/blog/page/2#posts");
    expect(screen.getByRole("link", { name: "Page 1" })).toHaveAttribute("href", "/blog#posts");
    expect(screen.getByRole("link", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  });

  it("filters posts when search term is entered", () => {
    render(<BlogIndexPage />);
    const searchInput = screen.getByPlaceholderText("Search articles...");
    fireEvent.change(searchInput, { target: { value: "xyznonexistent" } });
    expect(screen.getByText("No articles found.")).toBeInTheDocument();
  });

  it("/blog/page/2 shows the second twelve posts with page 2 current", async () => {
    render(await BlogIndexPageN({ params: Promise.resolve({ page: "2" }) }));
    const current = screen.getByRole("link", { name: "Page 2" });
    expect(current).toHaveAttribute("aria-current", "page");
    expect(current.className).toContain("bg-brand");
    expect(screen.getByRole("link", { name: "Prev" })).toHaveAttribute("href", "/blog#posts");
    const firstCard = screen.getAllByText("Read article")[0].closest("a")?.getAttribute("href");
    const pageOneSlugs = getIndexPosts().slice(0, 12).map((p) => `/${p.slug}`);
    expect(pageOneSlugs).not.toContain(firstCard);
    expect(firstCard).toBe(`/${getIndexPosts()[12].slug}`);
  });

  it("every index page is reachable: static params cover pages 2..N", () => {
    const pages = blogPageCount(getIndexPosts().length);
    expect(generateStaticParams()).toEqual(
      Array.from({ length: pages - 1 }, (_, i) => ({ page: String(i + 2) }))
    );
    expect(pages * 12).toBeGreaterThanOrEqual(getIndexPosts().length);
  });

  it("while a tag filter is on, page controls are buttons and still page", () => {
    render(<BlogIndexPage />);
    // The biggest tag has more than 12 posts, so it paginates.
    const counts = new Map<string, number>();
    for (const p of getIndexPosts()) counts.set(p.tag, (counts.get(p.tag) ?? 0) + 1);
    const [bigTag] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    fireEvent.click(screen.getByRole("button", { name: bigTag }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  });

  it("post cards link to root-level /[slug] (not /blog/[slug])", () => {
    render(<BlogIndexPage />);
    const readLinks = screen.getAllByText("Read article");
    readLinks.forEach((link) => {
      const anchor = link.closest("a");
      const href = anchor?.getAttribute("href") || "";
      expect(href).toMatch(/^\//);
      expect(href).not.toMatch(/^\/blog\//);
    });
  });
});
