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

test("home mostra o hero e as 6 coleções", async () => {
  renderAt("/");
  expect(screen.getByRole("heading", { level: 1, name: /do altar/i })).toBeInTheDocument();
  const picker = screen.getByTestId("moment-picker");
  ["Noivas", "Ternos", "Debutantes", "Festa & Madrinhas", "Daminhas", "Pajens"].forEach((title) =>
    expect(within(picker).getByText(title)).toBeInTheDocument()
  );
  expect(screen.queryByText(/cortejo/i)).not.toBeInTheDocument();
});

test("página de daminhas filtra por idade a partir da URL", async () => {
  renderAt("/colecoes/daminhas?tamanho=10");
  expect(await screen.findByRole("heading", { level: 1, name: "Daminhas" })).toBeInTheDocument();
  expect(screen.getByText("Idade")).toBeInTheDocument();
  const cards = within(screen.getByTestId("product-grid")).getAllByTestId("product-card");
  expect(cards).toHaveLength(2); // Pérola (6-10) e Anjinha (8-12)
});

test("categoria inexistente volta para o hub de coleções", async () => {
  renderAt("/colecoes/nao-existe");
  expect(await screen.findByRole("heading", { level: 1, name: /escolha o seu momento/i })).toBeInTheDocument();
});

test("favoritar uma peça atualiza o contador do cabeçalho", async () => {
  renderAt("/colecoes/noivas");
  await userEvent.click(await screen.findByRole("button", { name: /adicionar aurora à seleção/i }));
  expect(screen.getByRole("link", { name: "Minha seleção (1)" })).toBeInTheDocument();
});

test("página de ternos lista os ternos com filtro de tamanho", async () => {
  renderAt("/colecoes/ternos?tamanho=54");
  expect(await screen.findByRole("heading", { level: 1, name: "Ternos" })).toBeInTheDocument();
  expect(screen.getByText("Tamanho")).toBeInTheDocument();
  const cards = within(screen.getByTestId("product-grid")).getAllByTestId("product-card");
  expect(cards).toHaveLength(2); // Clássico e Padrinho
});

test("rota antiga /cortejo redireciona para a home", async () => {
  renderAt("/cortejo");
  expect(await screen.findByRole("heading", { level: 1, name: /do altar/i })).toBeInTheDocument();
});
