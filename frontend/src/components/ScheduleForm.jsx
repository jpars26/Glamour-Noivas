import { useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { saveDocument, isFirebaseConfigured } from "../config/firebase";
import categories, { getCategory } from "../data/categories";
import store from "../config/store";
import { buildWhatsAppUrl } from "../utils/whatsapp";

// Formulário de AGENDAMENTO de prova (a Iara tem um formulário de contato
// genérico). Pede a ocasião e a data do evento, que é o que a loja precisa
// para separar as peças. Salva na coleção "agendamentos" do Firestore e
// oferece continuar a conversa no WhatsApp.

const inputClass =
  "mt-1 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-midnight focus:border-champagne focus:outline-none focus:ring-2 focus:ring-champagne/30";
const labelClass = "text-[0.7rem] uppercase tracking-[0.2em] text-midnight/60";

const EMPTY = { nome: "", telefone: "", ocasiao: "", dataEvento: "", mensagem: "" };

// Limites — os mesmos do firestore.rules (o banco recusa o que passar disso).
export const LIMITS = { nome: 80, mensagem: 1000 };
export const OCCASIONS = [...categories.map((category) => category.slug), "outro"];

// Proteções contra robôs e envios repetidos:
//  - campo "armadilha" invisível: pessoas não veem, robôs preenchem;
//  - tempo mínimo de preenchimento: robôs enviam em milissegundos;
//  - intervalo entre envios do mesmo navegador;
//  - tempo máximo de espera: sem internet, o Firestore ficaria "pensando"
//    para sempre — depois disso mostramos o WhatsApp.
const MIN_FILL_MS = 3000;
const COOLDOWN_MS = 60_000;
const SAVE_TIMEOUT_MS = 12_000;
const LAST_SENT_KEY = "glamour:ultimoAgendamento";

const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);

const readLastSent = () => {
  try {
    return Number(localStorage.getItem(LAST_SENT_KEY)) || 0;
  } catch {
    return 0;
  }
};

export const validateSchedule = (data, today = new Date()) => {
  const errors = {};
  if (!data.nome.trim()) errors.nome = "Conte para a gente o seu nome";
  else if (data.nome.trim().length > LIMITS.nome) errors.nome = `Use até ${LIMITS.nome} caracteres`;
  else if (/[<>]/.test(data.nome)) errors.nome = "Use só letras no nome";
  if (!/^\d{10,11}$/.test(data.telefone)) errors.telefone = "Digite o WhatsApp com DDD (só números)";
  if (!OCCASIONS.includes(data.ocasiao)) errors.ocasiao = "Escolha a ocasião";
  if (data.mensagem.trim().length > LIMITS.mensagem) errors.mensagem = `Use até ${LIMITS.mensagem} caracteres`;
  if (data.dataEvento) {
    const todayIso = today.toISOString().slice(0, 10);
    if (data.dataEvento < todayIso) errors.dataEvento = "A data do evento já passou";
  }
  return errors;
};

export const buildScheduleMessage = (data) => {
  const category = getCategory(data.ocasiao);
  const [y, m, d] = (data.dataEvento || "").split("-");
  return [
    `Olá! Sou ${data.nome.trim()} e gostaria de agendar uma prova na ${store.name}.`,
    `Ocasião: ${category ? category.title : "Outra"}`,
    data.dataEvento ? `Data do evento: ${d}/${m}/${y}` : null,
    data.mensagem.trim() ? `\n${data.mensagem.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");
};

const ScheduleForm = ({ defaultOccasion = "", minFillMs = MIN_FILL_MS }) => {
  const [data, setData] = useState({ ...EMPTY, ocasiao: defaultOccasion });
  const [trap, setTrap] = useState("");
  const openedAt = useRef(Date.now());
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [lastMessage, setLastMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: name === "telefone" ? value.replace(/\D/g, "") : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateSchedule(data);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    const message = buildScheduleMessage(data);
    setLastMessage(message);

    // Robô: finge que deu certo e não grava nada.
    if (trap || Date.now() - openedAt.current < minFillMs) {
      setStatus("sent");
      return;
    }

    // Envio repetido em menos de 1 minuto no mesmo navegador.
    if (Date.now() - readLastSent() < COOLDOWN_MS) {
      setStatus("cooldown");
      return;
    }

    // Sem Firebase configurado (ex.: ambiente local), segue direto pro WhatsApp.
    if (!isFirebaseConfigured) {
      window.open(buildWhatsAppUrl(message), "_blank", "noopener");
      setStatus("sent");
      setData({ ...EMPTY, ocasiao: defaultOccasion });
      return;
    }

    setStatus("sending");
    try {
      await withTimeout(saveDocument("agendamentos", {
        nome: data.nome.trim(),
        telefone: data.telefone,
        ocasiao: data.ocasiao,
        dataEvento: data.dataEvento || null,
        mensagem: data.mensagem.trim(),
        origem: "site",
      }), SAVE_TIMEOUT_MS);
      try {
        localStorage.setItem(LAST_SENT_KEY, String(Date.now()));
      } catch {
        // sem localStorage: segue sem o intervalo
      }
      openedAt.current = Date.now();
      setStatus("sent");
      setData({ ...EMPTY, ocasiao: defaultOccasion });
    } catch (error) {
      console.error("Erro ao salvar agendamento:", error);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-line bg-surface p-8 text-center" role="status">
        <p className="font-display text-3xl italic text-midnight">Pedido recebido! ✨</p>
        <p className="mt-3 text-sm font-light text-midnight/70">
          Nossa equipe vai entrar em contato para confirmar o horário da sua prova.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={buildWhatsAppUrl(lastMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <FaWhatsapp /> Adiantar pelo WhatsApp
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="btn-outline">
            Novo agendamento
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative grid gap-5 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8" data-testid="schedule-form">
      <div className="sm:col-span-2">
        <label htmlFor="nome" className={labelClass}>Seu nome</label>
        <input id="nome" name="nome" autoComplete="name" maxLength={LIMITS.nome} value={data.nome} onChange={handleChange} className={inputClass} aria-invalid={!!errors.nome} />
        {errors.nome && <p role="alert" className="mt-1 text-xs text-red-700">{errors.nome}</p>}
      </div>

      <div>
        <label htmlFor="telefone" className={labelClass}>WhatsApp</label>
        <input
          id="telefone"
          name="telefone"
          inputMode="numeric"
          maxLength={11}
          placeholder="DDD + número"
          value={data.telefone}
          onChange={handleChange}
          className={inputClass}
          aria-invalid={!!errors.telefone}
        />
        {errors.telefone && <p role="alert" className="mt-1 text-xs text-red-700">{errors.telefone}</p>}
      </div>

      <div>
        <label htmlFor="ocasiao" className={labelClass}>Ocasião</label>
        <select id="ocasiao" name="ocasiao" value={data.ocasiao} onChange={handleChange} className={inputClass} aria-invalid={!!errors.ocasiao}>
          <option value="">Selecione…</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.title}
            </option>
          ))}
          <option value="outro">Outra ocasião</option>
        </select>
        {errors.ocasiao && <p role="alert" className="mt-1 text-xs text-red-700">{errors.ocasiao}</p>}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="dataEvento" className={labelClass}>Data do evento (opcional)</label>
        <input id="dataEvento" name="dataEvento" type="date" value={data.dataEvento} onChange={handleChange} className={inputClass} aria-invalid={!!errors.dataEvento} />
        {errors.dataEvento && <p role="alert" className="mt-1 text-xs text-red-700">{errors.dataEvento}</p>}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="mensagem" className={labelClass}>Conte um pouco do que você procura</label>
        <textarea id="mensagem" name="mensagem" rows={4} maxLength={LIMITS.mensagem} value={data.mensagem} onChange={handleChange} className={inputClass} aria-invalid={!!errors.mensagem} />
        {errors.mensagem && <p role="alert" className="mt-1 text-xs text-red-700">{errors.mensagem}</p>}
      </div>

      {/* Armadilha para robôs: fora da tela, sem foco pelo teclado. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="empresa">Empresa</label>
        <input id="empresa" name="empresa" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
      </div>

      {(status === "error" || status === "cooldown") && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl bg-blush/50 p-4 text-sm text-midnight sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <span>
            {status === "cooldown"
              ? "Você acabou de enviar um pedido. Para mudar algo, fale com a gente pelo WhatsApp."
              : "Não conseguimos enviar agora. Mande o mesmo pedido pelo WhatsApp:"}
          </span>
          <a href={buildWhatsAppUrl(lastMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
            <FaWhatsapp /> Enviar pelo WhatsApp
          </a>
        </div>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto disabled:opacity-60">
          {status === "sending" ? "Enviando…" : "Quero agendar minha prova"}
        </button>
      </div>
    </form>
  );
};

export default ScheduleForm;
