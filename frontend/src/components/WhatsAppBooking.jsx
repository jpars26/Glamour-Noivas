import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import categories, { getCategory } from "../data/categories";
import store from "../config/store";
import { buildWhatsAppUrl } from "../utils/whatsapp";

// Agendamento pelo WhatsApp. O site não guarda nada: a cliente escolhe a
// ocasião (e, se quiser, a data e um recado) e a mensagem chega pronta no
// WhatsApp da loja. Sem banco de dados, não há o que um robô possa lotar.

const inputClass =
  "mt-1 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-midnight focus:border-champagne focus:outline-none focus:ring-2 focus:ring-champagne/30";
const labelClass = "text-[0.7rem] uppercase tracking-[0.2em] text-midnight/60";

export const LIMITS = { nome: 80, mensagem: 500 };

const formatDate = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

export const buildBookingMessage = ({ nome = "", ocasiao = "", dataEvento = "", mensagem = "" }) => {
  const name = nome.trim().slice(0, LIMITS.nome);
  const note = mensagem.trim().slice(0, LIMITS.mensagem);
  const category = getCategory(ocasiao);
  return [
    `Olá! ${name ? `Sou ${name} e gostaria` : "Gostaria"} de agendar uma prova na ${store.name}.`,
    category ? `Ocasião: ${category.title}` : null,
    /^\d{4}-\d{2}-\d{2}$/.test(dataEvento) ? `Data do evento: ${formatDate(dataEvento)}` : null,
    note ? `\n${note}` : null,
  ]
    .filter(Boolean)
    .join("\n");
};

const WhatsAppBooking = ({ defaultOccasion = "" }) => {
  const [data, setData] = useState({ nome: "", ocasiao: defaultOccasion, dataEvento: "", mensagem: "" });
  const today = new Date().toISOString().slice(0, 10);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="grid gap-5 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8" data-testid="whatsapp-booking">
      <p className="text-sm font-light text-midnight/70 sm:col-span-2">
        Preencha o que quiser e toque no botão: a mensagem chega pronta no nosso WhatsApp e a gente confirma o
        horário da sua prova por lá.
      </p>

      <fieldset className="sm:col-span-2">
        <legend className={labelClass}>Ocasião</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = data.ocasiao === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setData((prev) => ({ ...prev, ocasiao: active ? "" : category.slug }))}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  active ? "border-brand bg-brand text-pearl" : "border-line text-midnight hover:border-champagne"
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="nome" className={labelClass}>Seu nome (opcional)</label>
        <input id="nome" name="nome" autoComplete="given-name" maxLength={LIMITS.nome} value={data.nome} onChange={handleChange} className={inputClass} />
      </div>

      <div>
        <label htmlFor="dataEvento" className={labelClass}>Data do evento (opcional)</label>
        <input id="dataEvento" name="dataEvento" type="date" min={today} value={data.dataEvento} onChange={handleChange} className={inputClass} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="mensagem" className={labelClass}>Recado (opcional)</label>
        <textarea id="mensagem" name="mensagem" rows={3} maxLength={LIMITS.mensagem} value={data.mensagem} onChange={handleChange} className={inputClass} placeholder="Ex.: procuro um vestido sereia, tamanho 40" />
      </div>

      <div className="sm:col-span-2">
        <a href={buildWhatsAppUrl(buildBookingMessage(data))} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">
          <FaWhatsapp /> Agendar pelo WhatsApp
        </a>
      </div>
    </div>
  );
};

export default WhatsAppBooking;
