import Brand from "@/components/Brand";

// Page title block — large brand-styled heading with a subtle gradient strip beneath.
// Matches the visual treatment used across the original Wix site.

export default function PageTitle({ children }) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-2">
      <div className="page-title-block">
        <h1 className="text-[34px] md:text-[40px] leading-none tracking-widest2 text-text">
          <Brand>{children}</Brand>
        </h1>
      </div>
    </div>
  );
}
