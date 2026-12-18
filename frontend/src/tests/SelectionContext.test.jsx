import { act, render, screen } from "@testing-library/react";
import { SelectionProvider, useSelection } from "../context/SelectionContext";

const Probe = () => {
  const { items, toggle, isSelected } = useSelection();
  return (
    <div>
      <span data-testid="count">{items.length}</span>
      <span data-testid="selected">{String(isSelected("n1"))}</span>
      <button onClick={() => toggle({ id: "n1", code: "N0001", name: "Aurora", category: "noivas", extra: "x" })}>toggle</button>
    </div>
  );
};

test("adiciona, remove e salva a seleção no localStorage", () => {
  render(
    <SelectionProvider>
      <Probe />
    </SelectionProvider>
  );
  act(() => screen.getByText("toggle").click());
  expect(screen.getByTestId("count")).toHaveTextContent("1");
  expect(screen.getByTestId("selected")).toHaveTextContent("true");
  const saved = JSON.parse(localStorage.getItem("glamour:selecao"));
  expect(saved).toEqual([{ id: "n1", code: "N0001", name: "Aurora", category: "noivas", image: undefined }]);

  act(() => screen.getByText("toggle").click());
  expect(screen.getByTestId("count")).toHaveTextContent("0");
});

test("recarrega a seleção salva ao abrir o site", () => {
  localStorage.setItem("glamour:selecao", JSON.stringify([{ id: "x", name: "Luna", category: "noivas" }]));
  render(
    <SelectionProvider>
      <Probe />
    </SelectionProvider>
  );
  expect(screen.getByTestId("count")).toHaveTextContent("1");
});

test("ignora conteúdo inválido no localStorage", () => {
  localStorage.setItem("glamour:selecao", "{quebrado");
  render(
    <SelectionProvider>
      <Probe />
    </SelectionProvider>
  );
  expect(screen.getByTestId("count")).toHaveTextContent("0");
});
