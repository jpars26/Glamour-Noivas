import store from "../config/store";
import { getCategory } from "../data/categories";

export const buildWhatsAppUrl = (message, phone = store.whatsappNumber) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const itemLine = (item) => {
  const category = getCategory(item.category);
  const label = category ? ` [${category.shortLabel}]` : "";
  return `- ${item.name}${item.code ? ` (Cód. ${item.code})` : ""}${label}`;
};

export const getDefaultMessage = () =>
  `Olá! Estou no site da ${store.name} e gostaria de mais informações.`;

export const getSelectionMessage = (items) =>
  `Olá! Montei minha seleção no site da ${store.name} e gostaria de agendar uma prova:\n\n${items
    .map(itemLine)
    .join("\n")}\n\nAguardo retorno!`;

export const getSingleItemMessage = (item, pageUrl) =>
  `Olá! Vi este modelo no site da ${store.name} e quero saber mais: ${item.name}${
    item.code ? ` (Cód. ${item.code})` : ""
  }${pageUrl ? `\n\n${pageUrl}` : ""}`;

export const getCategoryMessage = (categorySlug) => {
  const category = getCategory(categorySlug);
  return category
    ? category.whatsappMessage
    : getDefaultMessage();
};

// Mensagem do "Monte seu Cortejo": lista as crianças com o look e o tamanho.
export const getCortejoMessage = ({ eventDate, children }) => {
  const lines = children.map((child, index) => {
    const who = child.name?.trim() ? child.name.trim() : `Criança ${index + 1}`;
    const role = child.role === "pajens" ? "Pajem" : "Daminha";
    const look = child.look ? `${child.look.name} (Cód. ${child.look.code})` : "look a definir";
    const size = child.size ? ` — tam. ${child.size}` : "";
    return `${index + 1}. ${who} (${role}): ${look}${size}`;
  });
  return `Olá! Montei o cortejo do meu casamento no site da ${store.name}.${
    eventDate ? `\nData do evento: ${eventDate}` : ""
  }\n\n${lines.join("\n")}\n\nPodemos agendar a prova das crianças?`;
};
