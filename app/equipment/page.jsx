import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";
import Brand from "@/components/Brand";

export const metadata = {
  title: "Equipment | Masterlabs - Mastering Services and Vinyl Cutting | Dublin",
  description: "Please find below our analog and digital equipment list.",
};

// Equipment list — placeholder structure. Aidan to confirm exact pieces;
// the categories below match a typical mastering / cutting suite layout.
const EQUIPMENT_GROUPS = [
  {
    title: "Vinyl Cutting",
    items: [
      "Neumann VMS Special cutting lathe (rebuilt 2010)",
      "Neumann SX74 cutting head",
      "Vinylium-customised VG66 cutting amplifiers",
      "Vinylium Pitch Control computer",
      "Half-speed cutting (16⅔ rpm / 22.5 rpm)",
    ],
  },
  {
    title: "Monitoring",
    items: [
      "Purpose-built mastering room — interconnected and ventilated to specification",
      "Full 5.1 surround through to mono with seamless integrated switching",
      "(Specific monitor models — to confirm)",
    ],
  },
  {
    title: "Analogue Outboard",
    items: [
      "(EQs — to confirm)",
      "(Compressors — to confirm)",
      "(Tape machines — to confirm)",
    ],
  },
  {
    title: "Digital",
    items: [
      "WAV 24-bit (44 kHz – 192 kHz) supported",
      "DAT (including time code), F-1 / Sony PCM701, 1630",
      "(DAW + plug-in chain — to confirm)",
    ],
  },
  {
    title: "Tape Formats Accepted",
    items: [
      '1/4" – 1/2" – 1" – 2" tape width',
      '5" – 7" – 10" – 14" spool sizes',
      "3¾ ips – 7 ips – 15 ips – 30 ips tape speeds",
      "Beta SP, Cassette",
    ],
  },
];

export default function EquipmentPage() {
  return (
    <>
      <Header />
      <PageTitle>Equipment</PageTitle>

      <main className="mx-auto max-w-3xl px-4 pb-4">
        <section className="py-8 text-text-muted text-sm md:text-base leading-relaxed">
          <p>
            Below is the equipment list for the mastering suite and vinyl
            cutting room at Masterlabs. The cutting chain is built around a
            Neumann VMS Special — see the{" "}
            <Link href="/vinylcutting" className="text-accent hover:underline">
              Vinyl Cutting
            </Link>{" "}
            page for the full story.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 pb-12">
          {EQUIPMENT_GROUPS.map((group) => (
            <section
              key={group.title}
              className="py-6 border-t border-text-dim"
            >
              <h2 className="text-lg md:text-xl tracking-widest2 text-text mb-3">
                <Brand>{group.title}</Brand>
              </h2>
              <ul className="text-sm text-text-muted space-y-1.5 list-disc pl-5">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="text-xs text-text-soft pb-4">
          ↑ Aidan — entries marked &quot;to confirm&quot; are placeholders. Send me the
          exact gear and I&apos;ll fill them in.
        </p>
      </main>

      <QuickLinks />
      <Footer />
    </>
  );
}
