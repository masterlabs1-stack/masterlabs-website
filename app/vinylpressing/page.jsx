import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";
import Brand from "@/components/Brand";

export const metadata = {
  title: "Vinyl Pressing | Masterlabs | Dublin",
  description:
    "Short and full-run vinyl pressing in 7\", 10\" and 12\" formats — black and coloured wax, with sleeve and label artwork handled.",
};

// Pricing on these is by quote — Aidan to confirm and we'll wire it in.
const PACKAGES = [
  {
    name: "Dubplate / Test Cut",
    blurb:
      "Single acetate cut on the Neumann VMS Special. Free 12\" while you wait when you book a full mastering session.",
    cta: { label: "Dubplate offer", href: "/12-offer" },
  },
  {
    name: "12\" Short-Run Pressing",
    blurb:
      "Quantity of 250 × 12\" black vinyl records pressed from your master, with sleeves and centre labels included.",
    cta: { label: "Pressing offer", href: "/vinylpressingoffer" },
  },
  {
    name: "Custom Run",
    blurb:
      "Larger runs, coloured wax, gatefold sleeves, splatters, picture discs — get in touch with your spec and we'll quote.",
    cta: { label: "Request a quote", href: "/contact" },
  },
];

export default function VinylPressingPage() {
  return (
    <>
      <Header />
      <PageTitle>Vinyl Pressing</PageTitle>

      <main className="mx-auto max-w-3xl px-4 pb-4">
        <section className="py-8 text-text-muted text-sm md:text-base leading-relaxed space-y-4">
          <p>
            Please select one of our packages below, and feel free to{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact us
            </Link>{" "}
            for anything bespoke. Every pressing starts with a dedicated
            vinyl master cut on our Neumann VMS Special — the same lathe
            described on the{" "}
            <Link href="/vinylcutting" className="text-accent hover:underline">
              Vinyl Cutting
            </Link>{" "}
            page.
          </p>
        </section>

        <section className="py-4 border-t border-text-dim">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
            {PACKAGES.map((p) => (
              <div
                key={p.name}
                className="card-bordered p-5 flex flex-col"
              >
                <h2 className="text-lg tracking-widest2 text-text mb-3">
                  <Brand>{p.name}</Brand>
                </h2>
                <p className="text-sm text-text-muted leading-relaxed flex-1">
                  {p.blurb}
                </p>
                <Link
                  href={p.cta.href}
                  className="mt-5 inline-block text-sm tracking-widest2 text-accent hover:underline"
                >
                  <Brand>{p.cta.label}</Brand> →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="py-8 border-t border-text-dim text-sm text-text-soft">
          <p>
            Pricing varies with quantity, weight, colour and sleeve options.
            Once you know roughly what you&apos;re after, drop us a line on
            the{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact page
            </Link>{" "}
            and we&apos;ll come back with a written quote.
          </p>
        </section>
      </main>

      <QuickLinks />
      <Footer />
    </>
  );
}
