import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { SelectionProvider } from "../context/SelectionContext";
import { AppRoutes } from "../App";

const renderAt = (path) =>
  render(
    <HelmetProvider>
      <SelectionProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </SelectionProvider>
    </HelmetProvider>
  );

test("home mostra o hero, os 5 momentos e o convite do cortejo", async () => {
  renderAt("/");
  expect(screen.getByRole("heading", { level: 1, name: /do altar/i })).toBeInTheDocument();
  const picker = screen.getByTestId("moment-picker");
  ["Noivas", "Debutantes", "Festa & Madrinhas", "Daminhas", "Pajens"].forEach((title) =>
    expect(within(picker).getByText(title)).toBeInTheDocument()
  );
  expect(screen.getByRole("link", { name: /montar meu cortejo/i })).toHaveAttribute("href", "/cortejo");
});

test("página de daminhas filtra por idade a partir da URL", async () => {
  renderAt("/colecoes/daminhas?tamanho=10");
  expect(await screen.findByRole("heading", { level: 1, name: "Daminhas" })).toBeInTheDocument();
  expect(screen.getByText("Idade")).toBeInTheDocument();
  const cards = within(screen.getByTestId("product-grid")).getAllByTestId("product-card");
  expect(cards).toHaveLength(2); // Pérola (6-10) e Anjinha (8-12)
});

test("categoria inexistente volta para o hub de coleções", async () => {
  renderAt("/colecoes/ternos");
  expect(await screen.findByRole("heading", { level: 1, name: /escolha o seu momento/i })).toBeInTheDocument();
});

test("favoritar uma peça atualiza o contador do cabeçalho", async () => {
  renderAt("/colecoes/noivas");
  await userEvent.click(await screen.findByRole("button", { name: /adicionar aurora à seleção/i }));
  expect(screen.getByRole("link", { name: "Minha seleção (1)" })).toBeInTheDocument();
});

test("monte seu cortejo: adiciona pajem, escolhe look e monta a mensagem", async () => {
  renderAt("/cortejo");
  expect(await screen.findByRole("heading", { level: 1, name: /monte seu cortejo/i })).toBeInTheDocument();
  const list = screen.getByTestId("cortejo-list");
  expect(within(list).getAllByRole("listitem")).toHaveLength(2);

  await userEvent.click(screen.getByRole("button", { name: /^pajem$/i }));
  expect(within(list).getAllByRole("listitem")).toHaveLength(3);

  const first = within(list).getAllByRole("listitem")[0];
  await userEvent.click(within(first).getByRole("radio", { name: /florzinha/i }));

  const link = screen.getByRole("link", { name: /enviar cortejo/i });
  const text = decodeURIComponent(link.getAttribute("href").split("text=")[1]);
  expect(text).toContain("Florzinha (Cód. DM0001)");
  expect(screen.getByText(/1 daminha · 2 pajens/i)).toBeInTheDocument();
});
