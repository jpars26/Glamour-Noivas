// Brilho de 4 pontas — elemento de assinatura da Glamour (substitui a
// "etiqueta de tecido" da Iara).
export const Sparkle = ({ className = "", size = 14, twinkle = false, style }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
    style={style}
    className={`${twinkle ? "animate-twinkle" : ""} ${className}`}
  >
    <path
      fill="currentColor"
      d="M12 0c.6 5.6 3.4 9.4 12 12-8.6 2.6-11.4 6.4-12 12-.6-5.6-3.4-9.4-12-12C8.6 9.4 11.4 5.6 12 0z"
    />
  </svg>
);

export const SparkleDivider = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-3 text-champagne ${className}`} aria-hidden="true">
    <span className="h-px w-12 bg-gradient-to-r from-transparent to-champagne/70" />
    <Sparkle size={10} />
    <Sparkle size={16} />
    <Sparkle size={10} />
    <span className="h-px w-12 bg-gradient-to-l from-transparent to-champagne/70" />
  </div>
);

export default Sparkle;
