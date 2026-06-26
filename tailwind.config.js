/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Masterlabs brand palette — extracted from existing Wix theme
        bg:           "#000000",  // Pure black background — never drift from this
        accent:       "#ed1c24",  // The Masterlabs red (nav rules, image borders, active state)
        text:         "#cccccc",  // Body & most text
        "text-muted": "#a0a09f",  // Secondary copy
        "text-soft":  "#605e5e",  // Quiet UI text, dividers
        "text-dim":   "#2f2e2e",  // Hairlines, very subtle borders
      },
      fontFamily: {
        sans:   ["var(--font-inter)",   "system-ui", "sans-serif"],
        din:    ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        // Narrow display font used for nav, headings, taglines —
        // close to DIN Next Light's tall, condensed proportions.
        brand:  ["var(--font-brand)",   "var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        // Tuned wider than Tailwind defaults — original Wix nav had very open tracking
        wider2:  "0.12em",
        widest2: "0.18em",
        widest3: "0.25em",
      },
    },
  },
  plugins: [],
};
