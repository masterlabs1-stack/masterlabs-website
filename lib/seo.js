// Single source of truth for SEO + structured-data facts about the studio.
// Update here whenever the address, email, or canonical URL changes.

export const SITE = {
  name: "Masterlabs",
  shortDescription:
    "Custom analog & digital mastering and vinyl cutting in Ireland.",
  longDescription:
    "Masterlabs is a dedicated mastering and vinyl cutting suite in Boyle, Ireland. " +
    "We run a Neumann VMS Special cutting lathe with an SX74 head and a fully-equipped " +
    "analog / digital mastering room, serving artists and labels worldwide since 1998.",
  url: "https://masterlabs.net",
  email: "masterlabs1@gmail.com",
  founder: "Aidan Foley",
  established: "1998", // adjust if Aidan confirms a different year
};

export const STUDIO = {
  streetAddress: "Shop Street",
  addressLocality: "Boyle",
  addressRegion: "Co. Roscommon",
  postalCode: "F52 WY01",
  addressCountry: "IE",
};

// JSON-LD structured data — tells Google we are a real local
// mastering studio in Boyle, Ireland. Major SEO win for local search
// because none of the competitors (Abbey Road, Metropolis, Sterling) have it.
export const studioJsonLd = {
  "@context": "https://schema.org",
  "@type": ["RecordingStudio", "LocalBusiness"],
  name: SITE.name,
  description: SITE.longDescription,
  url: SITE.url,
  email: SITE.email,
  image: `${SITE.url}/brand/logo.png`,
  logo: `${SITE.url}/brand/logo.png`,
  founder: { "@type": "Person", name: SITE.founder },
  foundingDate: SITE.established,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: STUDIO.streetAddress,
    addressLocality: STUDIO.addressLocality,
    addressRegion: STUDIO.addressRegion,
    postalCode: STUDIO.postalCode,
    addressCountry: STUDIO.addressCountry,
  },
  areaServed: ["Ireland", "United Kingdom", "Europe", "Worldwide"],
  knowsAbout: [
    "Audio Mastering",
    "Vinyl Mastering",
    "Vinyl Cutting",
    "Stem Mastering",
    "Online Mastering",
    "Remote Mastering",
    "Dolby Atmos Mastering",
    "Audio Restoration",
    "Tape Transfer",
    "Lacquer Cutting",
    "Half-Speed Mastering",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Stereo Mastering" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Stem Mastering" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Vinyl Cutting (Neumann VMS Special)" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Audio Restoration" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Online / Remote Mastering" },
    },
  ],
  sameAs: [
    // Add real social links once they exist:
    // "https://www.instagram.com/masterlabs",
    // "https://www.facebook.com/masterlabs",
  ],
};
