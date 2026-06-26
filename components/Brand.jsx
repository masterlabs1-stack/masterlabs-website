// Renders text with the original Masterlabs typographic signature:
// each Word starts with a tall full-size capital, then continues in
// slightly-smaller capitals. Matches the DIN Next Light small-caps look
// from the original Wix site more accurately than `font-variant: small-caps`
// (which renders the small caps too short).
//
// Usage:
//   <Brand>Vinyl Cutting</Brand>           → V INYL  C UTTING
//   <Brand className="...">Home</Brand>     → H OME
//
// The proportions are controlled by .brand-head and .brand-body in globals.css —
// tweak there if the cap-to-small-cap ratio still feels off.

export default function Brand({ children, className = "" }) {
  const text = String(children ?? "");
  const tokens = text.split(/(\s+)/);

  return (
    <span className={`brand-text font-brand ${className}`}>
      {tokens.map((token, i) => {
        if (token === "") return null;
        if (/^\s+$/.test(token)) return <span key={i}>{token}</span>;

        const first = token[0];
        const rest = token.slice(1);

        return (
          <span key={i} className="brand-word">
            <span className="brand-head">{first.toUpperCase()}</span>
            {rest && (
              <span className="brand-body">{rest.toUpperCase()}</span>
            )}
          </span>
        );
      })}
    </span>
  );
}
