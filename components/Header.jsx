"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Brand from "@/components/Brand";

// The site header: logo, tagline, nav row flanked by red 1px rules.
// Same on every page — defined once here.
//
// Vinyl is a dropdown parent (matches the original Wix nav).
// On hover/focus on desktop, on click for touch.

const NAV_ITEMS = [
  { label: "Home",      href: "/" },
  { label: "Services",  href: "/services" },
  {
    label: "Vinyl",
    href: "/vinylcutting",
    children: [
      { label: 'Cutting',          href: "/vinylcutting" },
      { label: 'Pressing',         href: "/vinylpressing" },
      { label: 'Q/A & Templates',  href: "/vinyltemplates" },
    ],
  },
  { label: "Equipment", href: "/equipment" },
  { label: "Clients",   href: "/clients" },
  { label: "Pricing",   href: "/pricing" },
  { label: "Contact",   href: "/contact" },
];

function NavItem({ item }) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children?.length > 0;

  if (!hasChildren) {
    return (
      <li>
        <Link
          href={item.href}
          className="text-sm md:text-base tracking-widest2 text-text-muted hover:text-accent transition-colors"
        >
          <Brand>{item.label}</Brand>
        </Link>
      </li>
    );
  }

  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className="text-sm md:text-base tracking-widest2 text-text-muted hover:text-accent transition-colors"
      >
        <Brand>{item.label}</Brand>
        <span className="ml-1 text-[10px]">▾</span>
      </button>

      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-20">
          <ul className="bg-bg border border-text-dim min-w-[180px] py-2 shadow-lg">
            {item.children.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  className="block px-4 py-2 text-sm tracking-widest2 text-text-muted hover:text-accent hover:bg-text-dim/40 transition-colors whitespace-nowrap"
                  onClick={() => setOpen(false)}
                >
                  <Brand>{child.label}</Brand>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export default function Header() {
  return (
    <header className="w-full">
      {/* Logo block — the logo image already contains the
          "Analogue and Digital Mastering" tagline, so no separate text. */}
      <div className="flex justify-center pt-6 pb-6">
        <Link href="/" className="block">
          <Image
            src="/brand/logo.png"
            alt="Masterlabs — Analogue and Digital Mastering"
            width={624}
            height={135}
            priority
            className="h-auto w-[420px] md:w-[520px]"
          />
        </Link>
      </div>

      {/* Nav row, flanked by red rules that extend to the viewport edges */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 right-0 flex items-center pointer-events-none">
          <span className="rule-accent flex-1" />
        </div>
        {/* Nav UL uses `w-fit` so its black background only covers the items
            themselves — meaning the red rule shows through right up to Home
            on the left and Contact on the right, matching the original. */}
        <nav className="relative px-4">
          <ul className="mx-auto w-fit flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 md:gap-x-12 lg:gap-x-16 gap-y-2 py-3 bg-bg">
            {NAV_ITEMS.map((item) => (
              <NavItem key={item.href} item={item} />
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
