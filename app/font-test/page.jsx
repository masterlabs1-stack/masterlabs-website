import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Side-by-side font preview page.
// Same content rendered in INTER (left) and DM SANS (right).
// Pick whichever feels right and tell Claude — we'll lock it in across the site.

const SAMPLE_HEADING = "Mastering";
const SAMPLE_SUB = "Vinyl Cutting at Masterlabs";
const SAMPLE_BODY = `Mastering is the final step in the production of an audio track. It's a vital process that allows for final adjustments to ensure maximum impact on the listener. Our engineers work in a purpose-built studio, interconnected and ventilated to exacting specifications for the most accurate acoustic reference.`;
const SAMPLE_LIST = [
  "1/4\" — 1/2\" — 1\" — 2\" tape width",
  "5\" — 7\" — 10\" — 14\" spool sizes",
  "3 3/4 ips — 7ips — 15ips and 30ips tape speeds",
  "Beta SP",
  "Cassette",
];

function FontColumn({ name, fontClass, accent }) {
  return (
    <div className={`${fontClass} flex-1 min-w-0 px-6 py-8 border-l border-text-dim first:border-l-0`}>
      <div className="text-[11px] tracking-widest2 uppercase text-text-soft mb-6">
        {name}
      </div>

      <h2 className="text-3xl md:text-4xl tracking-wider2 uppercase text-text mb-2">
        {SAMPLE_HEADING}
      </h2>
      <h3 className="text-xl md:text-2xl tracking-wider2 uppercase text-text-muted mb-6">
        {SAMPLE_SUB}
      </h3>

      <p className="text-[15px] leading-relaxed text-text mb-6">
        {SAMPLE_BODY}
      </p>

      <ul className="space-y-2 text-[15px] leading-relaxed text-text">
        {SAMPLE_LIST.map((item) => (
          <li key={item}>· {item}</li>
        ))}
      </ul>

      <div className="mt-8">
        <button
          className="px-5 py-2 text-xs tracking-wider2 uppercase border border-accent text-text hover:bg-accent transition-colors"
          style={{ color: "#cccccc" }}
        >
          Sample button
        </button>
      </div>
    </div>
  );
}

export default function FontTestPage() {
  return (
    <>
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl md:text-3xl tracking-wider2 uppercase text-text mb-2">
          Font comparison
        </h1>
        <p className="text-sm text-text-muted mb-8">
          Same content, two fonts. Inter is the closest free match to DIN Next Light (your current
          Wix font). DM Sans is a slightly more geometric, DIN-flavoured alternative. Pick the one
          that feels right and we&apos;ll lock it in across the whole site.
        </p>

        <div className="flex flex-col md:flex-row border border-text-dim">
          <FontColumn name="Inter — recommended" fontClass="font-sans" />
          <FontColumn name="DM Sans" fontClass="font-din" />
        </div>
      </main>

      <Footer />
    </>
  );
}
