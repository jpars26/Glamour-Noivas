import { useEffect, useState } from "react";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";
import { useSelection } from "../context/SelectionContext";
import { buildWhatsAppUrl, getDefaultMessage, getSelectionMessage } from "../utils/whatsapp";

// WhatsApp + voltar ao topo num só lugar (na Iara eram dois componentes e o
// botão do WhatsApp aparecia duplicado na home).
const FloatingActions = () => {
  const { items } = useSelection();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const message = items.length > 0 ? getSelectionMessage(items) : getDefaultMessage();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Voltar ao topo"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-pearl text-midnight shadow transition-colors hover:text-champagne-dark"
        >
          <FaArrowUp size={14} />
        </button>
      )}
      <a
        href={buildWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp"
        data-testid="whatsapp-button"
        className="group flex h-14 items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-lg transition-all hover:pr-5"
      >
        <FaWhatsapp size={24} />
        <span className="hidden text-xs font-medium uppercase tracking-wider sm:inline">
          {items.length > 0 ? `Enviar seleção (${items.length})` : "Fale conosco"}
        </span>
      </a>
    </div>
  );
};

export default FloatingActions;
