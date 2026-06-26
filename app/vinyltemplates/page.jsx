import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";
import Brand from "@/components/Brand";

export const metadata = {
  title: "Q/A & templates | Masterlabs mastering",
  description:
    "Audio specifications, cutting form, and 12-inch label/sleeve templates for vinyl artwork.",
};

const CUT_TYPES = [
  {
    name: "Standard Cut",
    body:
      "Quality is most important to me and I want the best cut possible. If necessary, I am willing to accept corrections of volume and frequency content according to the cutting engineer's expert opinion. We will still always try to make it sound as close to the master source as possible.",
  },
  {
    name: "Flat Cut",
    body:
      "Quality is very important to me and I want a minimum of changes made, even if the record ends up quieter than most vinyl. This generally only applies if your audio has been specifically mastered for vinyl.",
  },
  {
    name: "Loud Cut",
    body:
      "Loudness is most important to me and reasonable distortion is acceptable. If the master contains lots of high frequencies, this may need to be reduced in order to cut loud.",
  },
  {
    name: "Flat & Loud",
    body:
      "I prefer loudness and minimum of changes to the master source supplied. Please be aware this is not recommended because there is a high risk of distortion.",
  },
];

const VINYL_CHECKLIST = [
  "Has your audio been specifically mastered for the dynamic and frequency range of vinyl?",
  "Have you considered the side split carefully and the running order?",
  "Have you checked the phase carefully with a correlation meter?",
  "Have you avoided excessive high-frequency transients?",
];

// File downloads — these PDFs/DOCX are listed in _inventory/sitemap.md.
// Drop the actual files into /public/downloads/ and these will work.
const TEMPLATES = [
  { label: "Acetate Cutting Form (DOCX)",  href: "/downloads/masterlabs-cutting-form.docx" },
  { label: "Audio Specifications (PDF)",   href: "/downloads/masterlabs-audio-specs.pdf" },
  { label: "12\" Centre Label Template",   href: "/downloads/masterlabs-12-label.pdf" },
  { label: "12\" Outer Sleeve Template",   href: "/downloads/masterlabs-12-sleeve.pdf" },
  { label: "12\" Gatefold Sleeve Template", href: "/downloads/masterlabs-12-gatefold.pdf" },
];

export default function TemplatesPage() {
  return (
    <>
      <Header />
      <PageTitle>Q/A &amp; Templates</PageTitle>

      <main className="mx-auto max-w-3xl px-4 pb-4">
        <section className="py-8 text-text-muted text-sm md:text-base leading-relaxed space-y-4">
          <h2 className="text-2xl md:text-3xl tracking-widest2 text-text mb-2">
            <Brand>Audio Specifications</Brand>
          </h2>
          <p>
            We accept all digital and analogue audio formats but prefer{" "}
            <strong className="text-text">WAV 24-bit (44 kHz – 192 kHz)</strong>{" "}
            for digital, and <strong className="text-text">½&quot;</strong> or{" "}
            <strong className="text-text">¼&quot;</strong> tape for analogue.
          </p>
          <p>
            Please provide your digital audio as one complete file for each
            side of the record (e.g. <code className="text-text">VCR-081_SideA.WAV</code>{" "}
            +{" "}
            <code className="text-text">VCR-081_SideB.WAV</code>) and send it
            with the completed{" "}
            <Link href="#templates" className="text-accent hover:underline">
              acetate cutting form
            </Link>{" "}
            via the{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact page
            </Link>{" "}
            so we can arrange secure upload.
          </p>
          <p>
            For analogue tapes: please supply on one spool per side, with
            leader tape as track markers, and clear indications of speed, EQ
            and noise reduction if used.
          </p>
        </section>

        <section className="py-8 border-t border-text-dim">
          <h2 className="text-2xl md:text-3xl tracking-widest2 text-text mb-4">
            <Brand>Vinyl Pre-flight Checklist</Brand>
          </h2>
          <p className="text-sm text-text-muted mb-4">
            Knowing the best options on supplying audio for vinyl can be
            difficult. Use this list as a starting point:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted">
            {VINYL_CHECKLIST.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>

        <section className="py-8 border-t border-text-dim">
          <h2 className="text-2xl md:text-3xl tracking-widest2 text-text mb-4">
            <Brand>Type of Cuts</Brand>
          </h2>
          <dl className="space-y-5 text-sm md:text-base text-text-muted">
            {CUT_TYPES.map((c) => (
              <div key={c.name}>
                <dt className="tracking-widest2 text-text mb-1">
                  <Brand>{c.name}</Brand>
                </dt>
                <dd>{c.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="py-8 border-t border-text-dim">
          <h2 className="text-2xl md:text-3xl tracking-widest2 text-text mb-4">
            <Brand>Visual Track Markers</Brand>
          </h2>
          <p className="text-sm md:text-base text-text-muted leading-relaxed">
            Please confirm whether you do <strong className="text-text">not</strong>{" "}
            require visual track markers (the rings between tracks on vinyl).
            If you would like VTMs but there are no pauses (digital silence),
            please supply a tracklist with running times so our engineers know
            where to insert them. VTMs do not affect the playback of your
            audio and they will not insert any additional pause or silence.
          </p>
        </section>

        <section id="templates" className="py-8 border-t border-text-dim">
          <h2 className="text-2xl md:text-3xl tracking-widest2 text-text mb-4">
            <Brand>Templates &amp; Downloads</Brand>
          </h2>
          <p className="text-sm text-text-muted mb-6">
            Cutting form, audio spec sheet, and artwork templates for centre
            labels, outer sleeves and gatefolds.
          </p>
          <ul className="space-y-2 text-sm">
            {TEMPLATES.map((t) => (
              <li key={t.href}>
                <a
                  href={t.href}
                  className="text-accent hover:underline"
                  download
                >
                  {t.label} ↓
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-text-soft mt-4">
            ↑ Files will be live once uploaded to <code>/public/downloads/</code>.
          </p>
        </section>
      </main>

      <QuickLinks />
      <Footer />
    </>
  );
}
