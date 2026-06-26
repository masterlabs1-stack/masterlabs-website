import Image from "next/image";
import Link from "next/link";
import Brand from "@/components/Brand";

// Site footer: tagline left, social icons + iTunes badge bottom.
// The horizontal divider on the right replicates the original layout.

export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-4 pb-10 pt-4">
      {/* Tagline + divider row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center pb-8">
        <div className="text-xs md:text-sm tracking-wider2 text-text-muted leading-relaxed">
          <Brand>
            Mastering Ireland, Masterlabs Custom Analogue and Digital Mastering
            Services
          </Brand>
        </div>
        <div className="hidden md:block">
          <span className="block h-px w-2/3 bg-text-soft" />
        </div>
      </div>

      {/* Copyright */}
      <div className="text-[11px] md:text-xs tracking-wider2 text-text-muted mb-8">
        <Brand>All rights and content reserved to the respectful owner.</Brand>
      </div>

      {/* Socials + iTunes badge row */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Link href="https://instagram.com" aria-label="Instagram" className="block">
            <Image src="/icons/social-1.png" alt="Instagram" width={28} height={28} />
          </Link>
          <Link href="https://facebook.com" aria-label="Facebook" className="block">
            <Image src="/icons/social-2.png" alt="Facebook" width={28} height={28} />
          </Link>
          <Link href="https://maps.google.com" aria-label="Google Maps" className="block">
            <Image src="/icons/social-3.png" alt="Google Maps" width={28} height={28} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
