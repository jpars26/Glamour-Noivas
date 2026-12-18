/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta Glamour: pérola + azul-noite + champanhe.
        // (A Iara usa bone/ink/vinho com cantos retos — aqui é tudo mais
        // quente, com arcos e pílulas.)
        pearl: "#FAF6F1",
        surface: "#FFFFFF",
        midnight: "#1F2235",
        champagne: "#B8935A",
        "champagne-dark": "#8F6E3C",
        blush: "#EFD9D2",
        line: "#E7DDD1",
        // Tons por categoria — só em detalhes (barras, pontos, sublinhados).
        noivas: "#C8A97E",
        festa: "#7B3F61",
        debutantes: "#C76B8A",
        daminhas: "#E3A6B4",
        pajens: "#3E5A7A",
        ternos: "#45484F",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        script: ['"Pinyon Script"', "cursive"],
        body: ["Jost", "sans-serif"],
      },
      borderRadius: {
        arch: "999px 999px 1.25rem 1.25rem",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        "pop-up": {
          "0%": { transform: "translate(-50%, 0) scale(0.6)", opacity: "0" },
          "40%": { transform: "translate(-50%, -30px) scale(1.15)", opacity: "1" },
          "100%": { transform: "translate(-50%, -90px) scale(1)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        twinkle: "twinkle 2.4s ease-in-out infinite",
        "pop-up": "pop-up 0.9s ease-out forwards",
        shimmer: "shimmer 3.5s linear infinite",
      },
    },
  },
  plugins: [],
};
