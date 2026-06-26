import Image from "next/image";
import Link from "next/link";
import Brand from "@/components/Brand";

// The 4-card row that appears on every page just above the footer.
// MASTERING / VINYL / RESTORATION / INFO — quick deep-links.
// Each card has the signature red border treatment.

const CARDS = [
  { label: "Mastering",   img: "/quicklinks/mastering.jpg",   href: "/services" },
  { label: "Vinyl",       img: "/quicklinks/vinyl.jpg",       href: "/vinylcutting" },
  { label: "Restoration", img: "/quicklinks/restoration.jpg", href: "/services#restoration" },
  { label: "Info",        img: "/quicklinks/info.jpg",        href: "/contact" },
];

export default function QuickLinks() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {CARDS.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group block card-bordered overflow-hidden"
          >
            <div className="relative aspect-[198/113]">
              <Image
                src={card.img}
                alt={card.label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-opacity group-hover:opacity-80"
              />
              <span className="absolute top-2 left-2 text-sm md:text-base tracking-widest2 text-text drop-shadow-md">
                <Brand>{card.label}</Brand>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
