import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickLinks from "@/components/QuickLinks";
import PageTitle from "@/components/PageTitle";

export const metadata = {
  title: "Prices | Masterlabs - Mastering Services and Vinyl Cutting | Dublin",
  description:
    "Mastering and vinyl cutting prices at Masterlabs, Dublin.",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <PageTitle>Pricing</PageTitle>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-text-muted text-sm">
          Pricing details to be added. Please get in touch via the{" "}
          <a className="text-accent hover:underline" href="/contact">
            contact page
          </a>{" "}
          for a quote in the meantime.
        </p>
      </main>
      <QuickLinks />
      <Footer />
    </>
  );
}
