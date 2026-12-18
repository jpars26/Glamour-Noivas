import { buildWhatsAppUrl, getCortejoMessage, getSelectionMessage } from "../utils/whatsapp";
import store from "../config/store";

test("buildWhatsAppUrl codifica a mensagem para o número da loja", () => {
  expect(buildWhatsAppUrl("Olá & tchau")).toBe(`https://wa.me/${store.whatsappNumber}?text=Ol%C3%A1%20%26%20tchau`);
});

test("mensagem da seleção lista código e categoria", () => {
  const message = getSelectionMessage([
    { id: "1", name: "Aurora", code: "N0001", category: "noivas" },
    { id: "2", name: "Florzinha", code: "DM0001", category: "daminhas" },
  ]);
  expect(message).toContain("- Aurora (Cód. N0001) [Noiva]");
  expect(message).toContain("- Florzinha (Cód. DM0001) [Daminha]");
});

test("mensagem do cortejo lista cada criança com papel, look e idade", () => {
  const message = getCortejoMessage({
    eventDate: "10/05/2027",
    children: [
      { role: "daminhas", name: "Alice", size: "4", look: { name: "Florzinha", code: "DM0001" } },
      { role: "pajens", name: "", size: "", look: null },
    ],
  });
  expect(message).toContain("Data do evento: 10/05/2027");
  expect(message).toContain("1. Alice (Daminha): Florzinha (Cód. DM0001) — tam. 4");
  expect(message).toContain("2. Criança 2 (Pajem): look a definir");
});

test("formatBrPhone formata celular e fixo", () => {
  const { formatBrPhone } = require("../config/store");
  expect(formatBrPhone("5535998849727")).toBe("(35) 99884-9727");
  expect(formatBrPhone("553534215345")).toBe("(35) 3421-5345");
});
