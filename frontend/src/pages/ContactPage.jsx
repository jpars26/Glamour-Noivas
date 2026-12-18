import { useSearchParams } from "react-router-dom";
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import ScheduleForm from "../components/ScheduleForm";
import Faq from "../components/Faq";
import { SparkleDivider } from "../components/Sparkle";
import store, { mapsSearchUrl, whatsappDisplay } from "../config/store";
import { CATEGORY_SLUGS } from "../data/categories";
import { buildWhatsAppUrl, getDefaultMessage } from "../utils/whatsapp";

const GENERAL_FAQ = [
  { q: "Preciso agendar para ir à loja?", a: "Para provas recomendamos agendar, assim separamos as peças e uma consultora fica só com você." },
  { q: "Quais as formas de pagamento?", a: "Cartão de crédito, PIX e parcelamento. Consulte condições especiais para pacotes (ex.: noivo e padrinhos, ou daminhas e pajens)." },
  { q: "Com quanto tempo de antecedência devo reservar?", a: "Noivas: 6 a 12 meses. Debutantes e madrinhas: 3 a 6 meses. Ternos: 1 a 3 meses. Daminhas e pajens: até 60 dias antes." },
];

const ContactPage = () => {
  const [params] = useSearchParams();
  const occasion = CATEGORY_SLUGS.includes(params.get("ocasiao")) ? params.get("ocasiao") : "";

  const cards = [
    { Icon: FaWhatsapp, title: "WhatsApp", text: whatsappDisplay(), href: buildWhatsAppUrl(getDefaultMessage()) },
    { Icon: FaPhone, title: "Telefone", text: store.phoneDisplay, href: `tel:+${store.phoneNumber}` },
    { Icon: FaEnvelope, title: "E-mail", text: store.email, href: `mailto:${store.email}` },
    { Icon: FaMapMarkerAlt, title: "Endereço", text: `${store.address.street} — ${store.address.city}/${store.address.state}`, href: mapsSearchUrl() },
  ];

  return (
    <Layout>
      <Seo title="Agende sua prova" description={`Agende sua prova na ${store.name}.`} path="/contato" />

      <section className="bg-gradient-to-b from-blush/60 to-pearl px-4 pb-10 pt-16 text-center sm:px-6">
        <p className="eyebrow">Atendimento com hora marcada</p>
        <h1 className="mt-3 font-display text-5xl font-medium text-midnight sm:text-6xl">Agende sua prova</h1>
        <SparkleDivider className="mt-6" />
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ScheduleForm defaultOccasion={occasion} />
        </div>
        <ul className="space-y-4 lg:col-span-2">
          {cards.map(({ Icon, title, text, href }) => (
            <li key={title}>
              <a
                href={href}
                target={/^(mailto|tel):/.test(href) ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-champagne"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-champagne-dark">
                  <Icon />
                </span>
                <span>
                  <span className="block text-[0.7rem] uppercase tracking-[0.2em] text-midnight/50">{title}</span>
                  <span className="block text-sm text-midnight">{text}</span>
                </span>
              </a>
            </li>
          ))}
          <li className="rounded-3xl border border-line bg-surface p-5">
            <span className="block text-[0.7rem] uppercase tracking-[0.2em] text-midnight/50">Horários</span>
            {store.hours.map((hour) => (
              <span key={hour.days} className="mt-1 block text-sm text-midnight">
                {hour.days}: {hour.time}
              </span>
            ))}
          </li>
        </ul>
      </section>

      <Faq items={GENERAL_FAQ} />
    </Layout>
  );
};

export default ContactPage;
