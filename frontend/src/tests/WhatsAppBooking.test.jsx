import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WhatsAppBooking, { buildBookingMessage } from "../components/WhatsAppBooking";

const decoded = () => decodeURIComponent(screen.getByRole("link", { name: /agendar pelo whatsapp/i }).getAttribute("href"));

test("mensagem mínima, sem nada preenchido", () => {
  expect(buildBookingMessage({})).toBe("Olá! Gostaria de agendar uma prova na Glamour Noivas.");
});

test("mensagem completa com nome, ocasião, data e recado", () => {
  const message = buildBookingMessage({ nome: " Ana ", ocasiao: "debutantes", dataEvento: "2027-03-20", mensagem: "Quero um 2 em 1" });
  expect(message).toContain("Sou Ana e gostaria");
  expect(message).toContain("Ocasião: Debutantes");
  expect(message).toContain("Data do evento: 20/03/2027");
  expect(message).toContain("Quero um 2 em 1");
});

test("ignora ocasião e data inválidas e corta textos longos", () => {
  const message = buildBookingMessage({ ocasiao: "hack", dataEvento: "<x>", mensagem: "a".repeat(5000) });
  expect(message).not.toContain("Ocasião");
  expect(message).not.toContain("Data do evento");
  expect(message.length).toBeLessThan(600);
});

test("o botão abre o WhatsApp da loja com o que foi escolhido", async () => {
  render(<WhatsAppBooking defaultOccasion="noivas" />);
  expect(screen.getByRole("button", { name: "Noivas" })).toHaveAttribute("aria-pressed", "true");
  expect(decoded()).toContain("Ocasião: Noivas");

  await userEvent.click(screen.getByRole("button", { name: "Ternos" }));
  await userEvent.type(screen.getByLabelText(/seu nome/i), "Bia");
  expect(decoded()).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
  expect(decoded()).toContain("Sou Bia");
  expect(decoded()).toContain("Ocasião: Ternos");
});
