import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";
import ContactForm from "@/components/ContactForm";
import Brand from "@/components/Brand";

// Studio address — confirmed by Aidan 2026-06-26.
// Email confirmed 2026-06-26.
const STUDIO = {
  addressLines: [
    "Shop Street",
    "Boyle",
    "F52 WY01",
    "Ireland",
  ],
  email: "masterlabs1@gmail.com",
};

export const metadata = {
  title: "Contact | Masterlabs - Mastering Services and Vinyl Cutting | Dublin",
  description:
    "Shop Street, Boyle, F52 WY01, Ireland.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <PageTitle>Contact Us</PageTitle>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="text-sm text-text-muted leading-relaxed">
            <p className="mb-2 tracking-widest2 text-text"><Brand>Studio</Brand></p>
            <address className="not-italic">
              {STUDIO.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>

            <p className="mt-6 mb-2 tracking-widest2 text-text">
              <Brand>Email</Brand>
            </p>
            <p>
              <a
                className="text-accent hover:underline"
                href={`mailto:${STUDIO.email}`}
              >
                {STUDIO.email}
              </a>
            </p>

            <p className="mt-6 mb-2 tracking-widest2 text-text">
              <Brand>Sending Mixes</Brand>
            </p>
            <p>
              Please complete the{" "}
              <Link
                href="/vinyltemplates#templates"
                className="text-accent hover:underline"
              >
                acetate cutting form
              </Link>{" "}
              first, and send it through with your mixes.
            </p>
          </div>

          <ContactForm to={STUDIO.email} />
        </div>
      </main>

      <QuickLinks />
      <Footer />
    </>
  );
}
