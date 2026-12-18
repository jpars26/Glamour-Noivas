import { useEffect, useState } from "react";
import { FaWhatsapp, FaTrashAlt, FaPlus } from "react-icons/fa";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import ProductImage from "../components/ProductImage";
import { SparkleDivider } from "../components/Sparkle";
import { productsByCategory, findProduct } from "../data/catalog";
import { buildWhatsAppUrl, getCortejoMessage } from "../utils/whatsapp";

// "Monte seu Cortejo" — recurso exclusivo da Glamour: a noiva cadastra cada
// daminha/pajem, escolhe o look e a idade, e envia tudo num WhatsApp só.
// Fica salvo no navegador para ela voltar depois.
const STORAGE_KEY = "glamour:cortejo";
const AGES = ["1", "2", "4", "6", "8", "10", "12"];
const ROLES = {
  daminhas: { label: "Daminha", tint: "bg-daminhas" },
  pajens: { label: "Pajem", tint: "bg-pajens" },
};

let nextId = Date.now();
const newChild = (role) => ({ id: String(nextId++), role, name: "", size: "", lookId: "" });

const loadState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.children)) return saved;
  } catch {
    /* ignora */
  }
  return { eventDate: "", children: [newChild("daminhas"), newChild("pajens")] };
};

const LookPicker = ({ role, value, onChange }) => {
  const looks = productsByCategory(role);
  return (
    <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2" role="radiogroup" aria-label={`Look da ${ROLES[role].label.toLowerCase()}`}>
      {looks.map((look) => (
        <button
          key={look.id}
          type="button"
          role="radio"
          aria-checked={value === look.id}
          onClick={() => onChange(value === look.id ? "" : look.id)}
          className={`w-24 shrink-0 rounded-2xl p-1 text-center transition-all ${
            value === look.id ? "bg-champagne/25 ring-2 ring-champagne" : "hover:bg-blush/40"
          }`}
        >
          <ProductImage product={look} compact className="pointer-events-none" />
          <span className="mt-1 block truncate text-xs text-midnight">{look.name}</span>
        </button>
      ))}
    </div>
  );
};

const CortejoPage = () => {
  const [state, setState] = useState(loadState);
  const { eventDate, children } = state;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignora */
    }
  }, [state]);

  const updateChild = (id, patch) =>
    setState((prev) => ({
      ...prev,
      children: prev.children.map((child) => (child.id === id ? { ...child, ...patch } : child)),
    }));
  const addChild = (role) => setState((prev) => ({ ...prev, children: [...prev.children, newChild(role)] }));
  const removeChild = (id) =>
    setState((prev) => ({ ...prev, children: prev.children.filter((child) => child.id !== id) }));

  const counts = {
    daminhas: children.filter((child) => child.role === "daminhas").length,
    pajens: children.filter((child) => child.role === "pajens").length,
  };

  const [y, m, d] = eventDate.split("-");
  const message = getCortejoMessage({
    eventDate: eventDate ? `${d}/${m}/${y}` : "",
    children: children.map((child) => ({ ...child, look: child.lookId ? findProduct(child.lookId) : null })),
  });

  return (
    <Layout>
      <Seo
        title="Monte seu cortejo"
        description="Escolha os looks das daminhas e pajens do seu casamento e envie tudo de uma vez para a Glamour Noivas."
        path="/cortejo"
      />

      <section className="bg-gradient-to-b from-blush/60 to-pearl px-4 pb-10 pt-16 text-center sm:px-6">
        <p className="eyebrow">Exclusivo Glamour</p>
        <h1 className="mt-3 font-display text-5xl font-medium text-midnight sm:text-6xl">Monte seu cortejo</h1>
        <p className="mx-auto mt-4 max-w-xl text-base font-light text-midnight/75">
          Cadastre cada daminha e pajem, escolha o look e a idade. Quando terminar, envie tudo para a
          gente pelo WhatsApp — sua lista fica salva neste navegador.
        </p>
        <SparkleDivider className="mt-6" />
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <label className="mx-auto flex max-w-xs flex-col text-center">
          <span className="eyebrow">Data do casamento</span>
          <input
            type="date"
            value={eventDate}
            onChange={(event) => setState((prev) => ({ ...prev, eventDate: event.target.value }))}
            className="mt-2 rounded-full border border-line bg-surface px-4 py-2 text-center text-midnight focus:border-champagne focus:outline-none"
          />
        </label>

        <ol className="mt-10 space-y-6" data-testid="cortejo-list">
          {children.map((child, index) => (
            <li key={child.id} className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 font-display text-xl text-midnight">
                  <span className={`h-2.5 w-2.5 rounded-full ${ROLES[child.role].tint}`} />
                  {index + 1}. {ROLES[child.role].label}
                </p>
                <button
                  type="button"
                  onClick={() => removeChild(child.id)}
                  aria-label={`Remover ${ROLES[child.role].label.toLowerCase()} ${index + 1}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-midnight/50 hover:bg-blush/50 hover:text-red-700"
                >
                  <FaTrashAlt size={13} />
                </button>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[0.7rem] uppercase tracking-[0.2em] text-midnight/60">Nome da criança</span>
                  <input
                    value={child.name}
                    onChange={(event) => updateChild(child.id, { name: event.target.value })}
                    placeholder="Opcional"
                    className="mt-1 w-full rounded-2xl border border-line px-4 py-2 focus:border-champagne focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[0.7rem] uppercase tracking-[0.2em] text-midnight/60">Idade</span>
                  <select
                    value={child.size}
                    onChange={(event) => updateChild(child.id, { size: event.target.value })}
                    className="mt-1 w-full rounded-2xl border border-line bg-surface px-4 py-2 focus:border-champagne focus:outline-none"
                  >
                    <option value="">Selecione…</option>
                    {AGES.map((age) => (
                      <option key={age} value={age}>
                        {age} {age === "1" ? "ano" : "anos"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <p className="mt-5 text-[0.7rem] uppercase tracking-[0.2em] text-midnight/60">Look</p>
              <LookPicker role={child.role} value={child.lookId} onChange={(lookId) => updateChild(child.id, { lookId })} />
              {child.lookId && child.size && !findProduct(child.lookId)?.sizes?.includes(child.size) && (
                <p className="mt-1 text-xs text-champagne-dark">Esta idade é sob consulta para este look — a gente confirma na prova.</p>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => addChild("daminhas")} className="btn-outline">
            <FaPlus size={10} /> Daminha
          </button>
          <button type="button" onClick={() => addChild("pajens")} className="btn-outline">
            <FaPlus size={10} /> Pajem
          </button>
        </div>

        <div className="mt-12 rounded-3xl bg-midnight p-8 text-center text-pearl">
          <p className="font-display text-2xl">
            {counts.daminhas} {counts.daminhas === 1 ? "daminha" : "daminhas"} · {counts.pajens}{" "}
            {counts.pajens === 1 ? "pajem" : "pajens"}
          </p>
          <p className="mt-2 text-sm font-light text-pearl/70">
            {children.filter((child) => child.lookId).length} de {children.length} com look escolhido
          </p>
          <a
            href={buildWhatsAppUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={children.length === 0}
            className={`btn-gold mt-6 ${children.length === 0 ? "pointer-events-none opacity-50" : ""}`}
          >
            <FaWhatsapp /> Enviar cortejo pelo WhatsApp
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default CortejoPage;
