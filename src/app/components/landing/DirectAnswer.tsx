/**
 * A 40–60 word plain answer at the top of a local page's own content: who
 * teaches there, where, what it costs, how to start. Google's AI answers and
 * other AI tools lift a page's first plain paragraph, and these pages opened
 * with marketing lines (Search Console AI report, Dec 2026).
 */
export default function DirectAnswer({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-10 max-w-3xl rounded-2xl border-l-4 border-accent bg-cream px-5 py-4 text-lg leading-relaxed text-zinc-800">
      <strong className="text-zinc-900">In short: </strong>
      {children}
    </p>
  );
}
