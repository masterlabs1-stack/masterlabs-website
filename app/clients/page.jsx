import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";
import { CLIENTS } from "@/lib/clients";

export const metadata = {
  title: "Our Clients | Masterlabs - Mastering and Vinyl Cutting | Dublin",
  description:
    "U2, Van Morrison, Foo Fighters, Sinéad O'Connor, Christy Moore, Republic of Loose, James Vincent McMorrow, Damien Rice, and many more.",
};

export default function ClientsPage() {
  return (
    <>
      <Header />
      <PageTitle>Clients</PageTitle>

      <main className="mx-auto max-w-5xl px-4 pb-4">
        <p className="text-sm text-text-muted py-4 max-w-2xl">
          A selection of artists and labels who have worked with Masterlabs
          over the years.
        </p>

        <ul className="columns-2 sm:columns-3 md:columns-4 gap-x-8 text-sm text-text-muted leading-7 py-6">
          {CLIENTS.map((name) => (
            <li key={name} className="break-inside-avoid">
              {name}
            </li>
          ))}
        </ul>
      </main>

      <QuickLinks />
      <Footer />
    </>
  );
}
