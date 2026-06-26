import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";
import Brand from "@/components/Brand";

export const metadata = {
  title: "Mastering Services | Masterlabs",
  description:
    "Stereo and stem mastering, online mastering, vinyl cutting (Neumann VMS Special), audio restoration and tape transfer from Masterlabs, Ireland.",
};

const ANALOGUE_FORMATS = [
  '1/4" – 1/2" – 1" – 2" tape width',
  '5" – 7" – 10" – 14" spool sizes',
  "3¾ips – 7ips – 15ips – 30ips tape speeds",
  "Beta SP",
  "Cassette",
];

const DIGITAL_FORMATS = [
  "DAT (including time code)",
  "F-1 — Sony PCM701",
  "1630",
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="py-10 border-t border-text-dim first:border-t-0">
      <h2 className="text-2xl md:text-3xl tracking-widest2 text-text mb-4">
        <Brand>{title}</Brand>
      </h2>
      <div className="text-sm md:text-base text-text-muted leading-relaxed space-y-4">
        {children}
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      {/* H1 = "Mastering" (the primary search term) rather than "Services"
          — matches what people Google and what Abbey Road / Metropolis do. */}
      <PageTitle>Mastering</PageTitle>

      <main className="mx-auto max-w-3xl px-4 pb-4">
        <Section id="formats" title="Formats Accepted">
          <p className="tracking-widest2 text-text text-xs">
            <Brand>Analogue tape formats</Brand>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            {ANALOGUE_FORMATS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <p className="tracking-widest2 text-text text-xs pt-4">
            <Brand>Digital tape formats</Brand>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            {DIGITAL_FORMATS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Section>

        <Section id="mastering" title="Mastering">
          <p>
            Mastering is the final step in the production of an audio track.
            It&apos;s a vital process that allows for final adjustments to ensure
            maximum impact on the listener.
          </p>
          <p>
            Our engineers work in a purpose-built studio, interconnected and
            ventilated to exacting specifications for the most accurate acoustic
            reference, while using some of the finest analogue and digital gear
            you&apos;ll find anywhere. All playback formats from 5.1 surround to
            mono are available with seamless integrated switching.
          </p>

          <p className="pt-2 tracking-widest2 text-text text-xs">
            <Brand>Mastering Services Offered</Brand>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong className="text-text">Stereo Mastering</strong> — single
              stereo mix in, final master out. Our default and most common
              service.
            </li>
            <li>
              <strong className="text-text">Stem Mastering</strong> — work from
              your separated stems (drums, bass, vocals, etc.) for finer
              control over the final balance.
            </li>
            <li>
              <strong className="text-text">Online Mastering</strong> — send
              your mixes via the upload link below, get masters back without
              attending the session.
            </li>
            <li>
              <strong className="text-text">Attended Mastering</strong> —
              in-person session at the studio in Boyle. The fastest path to
              a finished master when you want to be in the room.
            </li>
            <li>
              <strong className="text-text">Mastered for iTunes / Apple Digital Masters</strong>
              {" "}— certified delivery for streaming platforms.
            </li>
            <li>
              <strong className="text-text">Dolby Atmos consultation</strong>
              {" "}— for clients releasing in spatial audio, we advise on the
              chain and partner with Atmos-certified facilities for the
              encode.
            </li>
          </ul>
        </Section>

        <Section id="engineer" title="Mastering Engineer">
          <p>
            <strong className="text-text">Aidan Foley</strong> founded
            Masterlabs in 1998 as the first dedicated mastering suite in
            Ireland. Over 25+ years he has mastered records for U2, Van
            Morrison, Foo Fighters, Sinéad O&apos;Connor, Damien Rice,
            Christy Moore, James Vincent McMorrow and several hundred more
            artists and labels — see the{" "}
            <Link href="/clients" className="text-accent hover:underline">
              full client list
            </Link>
            .
          </p>
          <p>
            All mastering and vinyl cutting at Masterlabs is performed by
            Aidan directly. Get in touch via the{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact page
            </Link>{" "}
            to book.
          </p>
        </Section>

        <Section id="vinyl-cutting" title="Vinyl Cutting">
          <p>
            See the{" "}
            <Link href="/vinylcutting" className="text-accent hover:underline">
              Vinyl Cutting
            </Link>{" "}
            section for details on our Neumann VMS Special lathe, optimal
            running times, and the cutting process.
          </p>
        </Section>

        <Section id="restoration" title="Audio Restoration">
          <p>
            Audio restoration is the term used for the process of removing
            imperfections such as hiss, crackle, noise and buzz from audio
            recordings. Restoration can be performed directly on the recorded
            medium (e.g. washing a record with a cleansing solution) or through
            a digitised transfer using both software and hardware.
          </p>
          <p>
            Vinyl restoration is a form of audio restoration that seeks to
            repair the sound of damaged records. Modern techniques are usually
            performed by digitising an audio source from analog media — such as
            lacquer recordings, optical sources and magnetic tape — and then
            cleaning it up in a digital audio workstation.
          </p>
          <p>
            DAWs can perform broadband de-noising, de-crackle and de-hiss
            tasks automatically, and our engineers manually remove pops and
            ticks without leaving artifacts. Restoration is a time-consuming
            process that requires specific experience in music and film
            recording techniques.
          </p>
        </Section>

        <Section id="upload" title="Send Us Your Mixes">
          <p>
            After completing the{" "}
            <Link
              href="/vinyltemplates"
              className="text-accent hover:underline"
            >
              acetate cutting form
            </Link>
            , please get in touch via the{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact page
            </Link>{" "}
            to arrange secure upload of your mixes.
          </p>
        </Section>
      </main>

      <QuickLinks />
      <Footer />
    </>
  );
}
