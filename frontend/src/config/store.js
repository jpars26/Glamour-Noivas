// Ponto ÚNICO de dados da loja. Tudo que é específico da Glamour Noivas
// (telefone, endereço, redes) mora aqui — na Iara isso ficava espalhado
// em vários componentes.
const store = {
  name: "Glamour Noivas",
  slogan: "Cada momento merece o seu brilho",
  since: 2010, // CONFIRMAR: ano de fundação (aparece na página Sobre)
  phoneDisplay: "(35) 3421-5345", // telefone fixo
  phoneNumber: "553534215345", // fixo, só dígitos (link tel:)
  whatsappNumber: "5535998849727", // DDI + DDD + número, só dígitos
  email: "contato@glamournoivas.com.br", // CONFIRMAR
  address: {
    street: "Av. Doutor Lisboa, 119 - Centro",
    city: "Pouso Alegre",
    state: "MG",
  },
  hours: [
    { days: "Segunda a sexta", time: "09h às 18h" },
    { days: "Sábado", time: "09h às 13h" },
  ],
  social: {
    instagram: "https://www.instagram.com/glaamournoivass/",
    facebook: "https://www.facebook.com/glamournoivass/",
    tiktok: "", // opcional
  },
  siteUrl: "https://www.glamournoivas.com.br",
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

export const mapsSearchUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${store.address.street}, ${store.address.city} - ${store.address.state}`
  )}`;

export default store;
