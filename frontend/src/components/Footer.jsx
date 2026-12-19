import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaTiktok } from "react-icons/fa";
import store, { formatBrPhone, mapsSearchUrl, whatsappNumbers } from "../config/store";
import categories from "../data/categories";
import { buildWhatsAppUrl, getDefaultMessage } from "../utils/whatsapp";
import Logo from "./Logo";
import Monogram from "./Monogram";
import { SparkleDivider } from "./Sparkle";

const Footer = () => {
  const socials = [
    { href: store.social.instagram, label: "Instagram", Icon: FaInstagram },
    { href: store.social.facebook, label: "Facebook", Icon: FaFacebookF },
    { href: store.social.tiktok, label: "TikTok", Icon: FaTiktok },
    { href: buildWhatsAppUrl(getDefaultMessage()), label: "WhatsApp", Icon: FaWhatsapp },
  ].filter((social) => social.href);

  return (
    <footer className="bg-brand px-4 pb-28 pt-16 text-pearl sm:px-6 sm:pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <Monogram ring size={76} className="mb-4 text-pearl" />
          <Logo light />
          <p className="mt-4 font-display text-xl italic text-pearl/80">{store.slogan}</p>
          <SparkleDivider className="mt-6" />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-10 text-sm sm:grid-cols-4">
          <div>
            <h2 className="eyebrow text-champagne">Coleções</h2>
            <ul className="mt-3 space-y-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link to={`/colecoes/${category.slug}`} className="text-pearl/75 transition-colors hover:text-champagne">
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-champagne">A loja</h2>
            <ul className="mt-3 space-y-2">
              <li><Link to="/sobre" className="text-pearl/75 hover:text-champagne">Nossa história</Link></li>
              <li><Link to="/contato" className="text-pearl/75 hover:text-champagne">Agendar prova</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-champagne">Visite</h2>
            <a href={mapsSearchUrl()} target="_blank" rel="noopener noreferrer" className="mt-3 block text-pearl/75 hover:text-champagne">
              {store.address.street}
              <br />
              {store.address.city} - {store.address.state}
            </a>
            <p className="mt-3 text-pearl/75">
              {whatsappNumbers().map((number) => (
                <a key={number} href={buildWhatsAppUrl(getDefaultMessage(), number)} target="_blank" rel="noopener noreferrer" className="block hover:text-champagne">
                  WhatsApp {formatBrPhone(number)}
                </a>
              ))}
              <a href={`tel:+${store.phoneNumber}`} className="block hover:text-champagne">Tel. {store.phoneDisplay}</a>
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-champagne">Horários</h2>
            <ul className="mt-3 space-y-1 text-pearl/75">
              {store.hours.map((hour) => (
                <li key={hour.days}>
                  {hour.days}: {hour.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-pearl/10 pt-6 sm:flex-row">
          <div className="flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/20 text-pearl/80 transition-colors hover:border-champagne hover:text-champagne"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
          <p className="text-xs text-pearl/50">
            © {new Date().getFullYear()} {store.name} · Feito por{" "}
            <a href="https://github.com/jpars26" className="underline hover:text-champagne">Jpars26</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
