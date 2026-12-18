import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ScheduleForm, { buildScheduleMessage, validateSchedule } from "../components/ScheduleForm";
import { saveDocument } from "../config/firebase";

const valid = { nome: "Ana", telefone: "35999998888", ocasiao: "debutantes", dataEvento: "2027-03-20", mensagem: "" };

describe("validateSchedule", () => {
  test("aceita dados válidos", () => {
    expect(validateSchedule(valid, new Date("2026-12-18"))).toEqual({});
  });

  test("aponta campos obrigatórios e data passada", () => {
    const errors = validateSchedule(
      { nome: " ", telefone: "123", ocasiao: "", dataEvento: "2020-01-01", mensagem: "" },
      new Date("2026-12-18")
    );
    expect(Object.keys(errors).sort()).toEqual(["dataEvento", "nome", "ocasiao", "telefone"]);
  });
});

test("buildScheduleMessage formata a data e a ocasião", () => {
  const message = buildScheduleMessage({ ...valid, mensagem: "Quero um 2 em 1" });
  expect(message).toContain("Ocasião: Debutantes");
  expect(message).toContain("Data do evento: 20/03/2027");
  expect(message).toContain("Quero um 2 em 1");
});

test("mostra erros e não envia quando o formulário está vazio", async () => {
  render(<ScheduleForm />);
  await userEvent.click(screen.getByRole("button", { name: /agendar minha prova/i }));
  expect(screen.getAllByRole("alert").length).toBeGreaterThanOrEqual(3);
  expect(saveDocument).not.toHaveBeenCalled();
});

test("salva o agendamento no Firestore", async () => {
  render(<ScheduleForm defaultOccasion="daminhas" />);
  await userEvent.type(screen.getByLabelText(/seu nome/i), "Bia");
  await userEvent.type(screen.getByLabelText(/whatsapp/i), "(35) 99999-8888");
  await userEvent.click(screen.getByRole("button", { name: /agendar minha prova/i }));

  await waitFor(() =>
    expect(saveDocument).toHaveBeenCalledWith(
      "agendamentos",
      expect.objectContaining({ nome: "Bia", telefone: "35999998888", ocasiao: "daminhas" })
    )
  );
  expect(await screen.findByText(/pedido recebido/i)).toBeInTheDocument();
});
