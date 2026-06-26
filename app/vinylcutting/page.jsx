import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";
import Brand from "@/components/Brand";

export const metadata = {
  title: "Vinyl Cutting | Masterlabs | Dublin",
  description:
    "Masterlabs runs a Neumann 'VMS Special' cutting lathe with an SX74 head — the loudest and clearest acetate cutting head ever made by Neumann.",
};

// Optimal & maximum running times — confirm these values with Aidan before launch.
const RUNNING_TIMES = [
  { format: "7\" 33rpm",  optimal: "5:30 / side", maximum: "6:30 / side" },
  { format: "7\" 45rpm",  optimal: "4:30 / side", maximum: "5:30 / side" },
  { format: "10\" 33rpm", optimal: "10:00 / side", maximum: "12:00 / side" },
  { format: "10\" 45rpm", optimal: "8:00 / side",  maximum: "10:00 / side" },
  { format: "12\" 33rpm", optimal: "16:00 / side", maximum: "20:00 / side" },
  { format: "12\" 45rpm", optimal: "12:00 / side", maximum: "15:00 / side" },
];

export default function VinylCuttingPage() {
  return (
    <>
      <Header />
      <PageTitle>Vinyl Cutting</PageTitle>

      <main className="mx-auto max-w-3xl px-4 pb-4">
        <section className="py-8 text-text-muted text-sm md:text-base leading-relaxed space-y-4">
          <p>
            Masterlabs runs a Neumann <strong className="text-text">VMS Special</strong>{" "}
            cutting lathe. The cutting head is an{" "}
            <strong className="text-text">SX74</strong> — the loudest and clearest
            acetate cutting head ever made by Neumann. The cutting amps are{" "}
            <strong className="text-text">VG66</strong>, customised by Vinylium.
          </p>
          <p>
            The lathe was recently upgraded with the Vinylium Pitch Control
            computer, which lets us cut longer and louder than ever before.
            We can also cut at half-speed (16⅔rpm and 22.5rpm), which gives the
            amps an additional 4 dB with no distortion, compression or
            high-frequency limiting.
          </p>
          <p>
            The machine has had a complete rebuild (2010), and is currently
            running far above its original factory spec.
          </p>
          <p className="text-text tracking-widest2 text-sm pt-2">
            <Brand>
              At Masterlabs we create a dedicated master for the cut to vinyl,
              which ensures the best possible audio quality.
            </Brand>
          </p>
        </section>

        <section className="py-8 border-t border-text-dim">
          <h2 className="text-2xl md:text-3xl tracking-widest2 text-text mb-6">
            <Brand>Running Times</Brand>
          </h2>
          <p className="text-xs text-text-soft mb-4">
            Optimal and maximum guidelines per side.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left tracking-widest2 text-sm text-text border-b border-text-dim">
                  <th className="py-3 pr-4 font-normal"><Brand>Format</Brand></th>
                  <th className="py-3 pr-4 font-normal"><Brand>Optimal</Brand></th>
                  <th className="py-3 pr-4 font-normal"><Brand>Maximum</Brand></th>
                </tr>
              </thead>
              <tbody>
                {RUNNING_TIMES.map((row) => (
                  <tr key={row.format} className="border-b border-text-dim/60">
                    <td className="py-3 pr-4 text-text">{row.format}</td>
                    <td className="py-3 pr-4 text-text-muted">{row.optimal}</td>
                    <td className="py-3 pr-4 text-text-muted">{row.maximum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-text-soft mt-4">
            Going beyond optimal is fine; going beyond maximum compromises
            level and frequency response. Get in touch if you&apos;re close to
            the limit and we&apos;ll advise.
          </p>
        </section>
      </main>

      <QuickLinks />
      <Footer />
    </>
  );
}
