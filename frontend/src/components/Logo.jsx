import store from "../config/store";

// Logotipo tipográfico provisório (até a loja enviar o logo oficial):
// "Glamour" em caligrafia + "NOIVAS" espaçado.
const Logo = ({ light = false, className = "" }) => (
  <span className={`inline-flex flex-col items-center leading-none ${className}`} aria-label={store.name}>
    <span className={`font-script text-3xl sm:text-4xl ${light ? "text-pearl" : "text-midnight"}`}>Glamour</span>
    <span className={`-mt-1 text-[0.55rem] font-medium tracking-[0.55em] ${light ? "text-champagne" : "text-champagne-dark"}`}>
      NOIVAS
    </span>
  </span>
);

export default Logo;
