import { useEffect, useState } from "react";

// Só na prévia (npm run build:preview): alterna entre a paleta atual e a
// paleta da loja (magenta + dourado do logo) para comparar.
const OPTIONS = [
  { id: "atual", label: "Atual", swatch: ["#1F2235", "#B8935A"] },
  { id: "loja", label: "Cores da loja", swatch: ["#A6024C", "#FFD147"] },
];

const PaletteSwitch = () => {
  const [theme, setTheme] = useState("loja");

  useEffect(() => {
    if (theme === "loja") document.documentElement.dataset.theme = "loja";
    else delete document.documentElement.dataset.theme;
  }, [theme]);

  return (
    <div className="fixed bottom-5 left-5 z-[70] flex items-center gap-1 rounded-full border border-line bg-surface/95 p-1 text-[0.65rem] font-medium uppercase tracking-[0.15em] shadow-xl backdrop-blur">
      <span className="px-2 text-midnight/60">Paleta</span>
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => setTheme(option.id)}
          className={`flex items-center gap-2 rounded-full px-3 py-2 transition-colors ${
            theme === option.id ? "bg-brand text-pearl" : "text-midnight hover:bg-blush/60"
          }`}
          aria-pressed={theme === option.id}
        >
          <span className="flex">
            {option.swatch.map((color) => (
              <span key={color} className="-ml-1 h-3 w-3 rounded-full border border-white first:ml-0" style={{ background: color }} />
            ))}
          </span>
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default PaletteSwitch;
