// Tailwind classes shared across sections, so cards, date labels and titles look the same everywhere.

// Blue-to-cyan fill for the name and the section titles ("Keep The Gradient")
export const gradientText =
  "bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent";

// Bordered card that lifts slightly on hover
export const card =
  "p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 transition";

// Small rounded label for dates
export const pill =
  "text-xs font-mono font-semibold text-blue-400 bg-blue-500/10 py-1 px-3 rounded-full";
