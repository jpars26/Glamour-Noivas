import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";
import { useSelection } from "../context/SelectionContext";
import categories from "../data/categories";
import Logo from "./Logo";

const NAV_LINKS = [
  { to: "/colecoes", label: "Coleções" },
  { to: "/cortejo", label: "Monte seu Cortejo" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Agendar" },
];

const linkClass = ({ isActive }) =>
  `relative py-2 text-xs uppercase tracking-[0.2em] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-champagne after:transition-all ${
    isActive ? "text-midnight after:w-full" : "text-midnight/70 after:w-0 hover:text-midnight hover:after:w-full"
  }`;

const Header = () => {
  const { items } = useSelection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-pearl/95 shadow-[0_1px_0_#E7DDD1] backdrop-blur" : "bg-pearl/70 backdrop-blur-sm"
      }`}
    >
      {/* Faixa de categorias — atalho direto para cada "momento" */}
      <div className="hidden bg-midnight text-pearl md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-8 px-6 py-1.5">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/colecoes/${category.slug}`}
              className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-pearl/80 transition-colors hover:text-champagne"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${category.tint}`} />
              {category.title}
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6">
        <div className="flex flex-1 md:hidden">
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-midnight"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <HiX size={24} /> : <HiOutlineMenuAlt4 size={24} />}
        </button>
        </div>

        <nav className="hidden flex-1 md:block" aria-label="Principal">
          <ul className="flex gap-8">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="flex flex-1 items-center justify-end gap-8">
          <ul className="hidden gap-8 md:flex">
            {NAV_LINKS.slice(2).map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/minha-selecao"
            className="relative flex h-11 w-11 items-center justify-center text-midnight transition-colors hover:text-champagne-dark"
            aria-label={`Minha seleção (${items.length})`}
          >
            <FaRegHeart size={19} />
            {items.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-semibold text-pearl">
                {items.length}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-pearl px-6 pb-6 md:hidden" aria-label="Menu móvel">
          <ul className="flex flex-col gap-1 pt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass} onClick={() => setOpen(false)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-6">Momentos</p>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/colecoes/${category.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-xs text-midnight"
                >
                  <span className={`h-2 w-2 rounded-full ${category.tint}`} />
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
