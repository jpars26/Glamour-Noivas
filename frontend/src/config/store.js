// Ponto ÚNICO de dados da loja. Tudo que é específico da Glamour Noivas
// (telefone, endereço, redes) mora aqui — na Iara isso ficava espalhado
// em vários componentes.
const store = {
  name: "Glamour Noivas",
  slogan: "Cada momento merece o seu brilho",
  since: 2003, // ano de fundação (aparece na página Sobre)
  phoneDisplay: "(35) 3421-5345", // telefone fixo
  phoneNumber: "553534215345", // fixo, só dígitos (link tel:)
  whatsappNumber: "5535998849727", // principal (botões do site): DDI + DDD + número, só dígitos
  whatsappNumber2: "5535999373905", // segundo WhatsApp (aparece em Contato e no rodapé); "" para esconder
  email: "glamournoivas2023@gmail.com",
  address: {
    street: "Av. Doutor Lisboa, 119 - Centro",
    city: "Pouso Alegre",
    state: "MG",
  },
  hours: [
    // `schemaDays`, `opens` e `closes` vão para os dados estruturados do Google.
    { days: "Segunda a sexta", time: "09h às 18h", schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { days: "Sábado", time: "09h às 13h", schemaDays: ["Saturday"], opens: "09:00", closes: "13:00" },
  ],
  // Cidades/regiões atendidas (SEO local e dados estruturados).
  region: "Sul de Minas",
  social: {
    instagram: "https://www.instagram.com/glaamournoivass/",
    facebook: "https://www.facebook.com/glamournoivass/",
    tiktok: "", // opcional
  },
  // Endereço oficial do site (canonical, sitemap, Open Graph). Enquanto o
  // domínio próprio não aponta para o Firebase, use o endereço do Hosting.
  siteUrl: "https://glamour-noivas.web.app",
};

// "5535998849727" -> "(35) 99884-9727"
export const formatBrPhone = (digits) => {
  const local = String(digits).replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  const ddd = local.slice(0, 2);
  const rest = local.slice(2);
  const split = rest.length === 9 ? 5 : 4;
  return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
};

export const whatsappDisplay = () => formatBrPhone(store.whatsappNumber);

// Todos os WhatsApps da loja, o principal primeiro.
export const whatsappNumbers = () => [store.whatsappNumber, store.whatsappNumber2].filter(Boolean);

export const mapsSearchUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${store.address.street}, ${store.address.city} - ${store.address.state}`
  )}`;

export default store;
