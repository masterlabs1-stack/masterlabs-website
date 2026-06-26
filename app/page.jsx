import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import Brand from "@/components/Brand";

// Home page — minimal, image-led, matches the original Wix design intent.
// Hero is the mastering-console close-up, no text overlay (clean shop-front feel).

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero image */}
        <section className="mx-auto max-w-4xl px-4 pt-6 pb-4">
          <div className="relative aspect-[711/474] w-full">
            <Image
              src="/brand/hero.png"
              alt="Masterlabs mastering console"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
              priority
            />
          </div>
        </section>

        {/* Font-test access during build phase — temporary */}
        <div className="mx-auto max-w-5xl px-4 py-2 text-center">
          <Link
            href="/font-test"
            className="text-sm tracking-widest2 text-text-soft hover:text-accent transition-colors"
          >
            <Brand>Compare fonts</Brand> →
          </Link>
        </div>

        <QuickLinks />
      </main>

      <Footer />
    </>
  );
}
