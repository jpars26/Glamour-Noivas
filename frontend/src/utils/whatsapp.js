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

