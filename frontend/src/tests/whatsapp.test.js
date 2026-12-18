import { buildWhatsAppUrl, getSelectionMessage } from "../utils/whatsapp";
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

test("formatBrPhone formata celular e fixo", () => {
  const { formatBrPhone } = require("../config/store");
  expect(formatBrPhone("5535998849727")).toBe("(35) 99884-9727");
  expect(formatBrPhone("553534215345")).toBe("(35) 3421-5345");
});
