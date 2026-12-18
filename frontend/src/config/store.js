// Ponto ÚNICO de dados da loja. Tudo que é específico da Glamour Noivas
// (telefone, endereço, redes) mora aqui — na Iara isso ficava espalhado
// em vários componentes.
//
// TODO: substituir os valores marcados pelos dados reais da loja.
const store = {
  name: "Glamour Noivas",
  slogan: "Cada momento merece o seu brilho",
  since: 2010, // TODO: ano de fundação
  phoneDisplay: "(00) 00000-0000", // TODO
  whatsappNumber: "5500000000000", // TODO: DDI + DDD + número, só dígitos
  email: "contato@glamournoivas.com.br", // TODO
  address: {
    street: "Rua Exemplo, 123 - Centro", // TODO
    city: "Sua Cidade", // TODO
    state: "UF", // TODO
  },
  hours: [
    { days: "Segunda a sexta", time: "09h às 18h" },
    { days: "Sábado", time: "09h às 13h" },
  ],
  social: {
    instagram: "https://www.instagram.com/", // TODO
    facebook: "https://www.facebook.com/", // TODO
    tiktok: "", // opcional
  },
  siteUrl: "https://www.glamournoivas.com.br", // TODO
};

export const mapsSearchUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${store.address.street}, ${store.address.city} - ${store.address.state}`
  )}`;

export default store;
