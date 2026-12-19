import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ScheduleForm, { buildScheduleMessage, LIMITS, validateSchedule } from "../components/ScheduleForm";
import { saveDocument } from "../config/firebase";

beforeEach(() => {
  localStorage.clear();
  saveDocument.mockClear();
});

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
  render(<ScheduleForm defaultOccasion="daminhas" minFillMs={0} />);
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

const fillValid = async () => {
  await userEvent.type(screen.getByLabelText(/seu nome/i), "Bia");
  await userEvent.type(screen.getByLabelText(/whatsapp/i), "35999998888");
};

test("rejeita nome com < >, ocasião inexistente e mensagem longa demais", () => {
  const errors = validateSchedule(
    { ...valid, nome: "<script>", ocasiao: "hack", mensagem: "x".repeat(LIMITS.mensagem + 1) },
    new Date("2026-12-18")
  );
  expect(Object.keys(errors).sort()).toEqual(["mensagem", "nome", "ocasiao"]);
});

test("robô que preenche o campo armadilha não grava nada", async () => {
  render(<ScheduleForm defaultOccasion="noivas" minFillMs={0} />);
  await fillValid();
  await userEvent.type(document.getElementById("empresa"), "Spam LTDA");
  await userEvent.click(screen.getByRole("button", { name: /agendar minha prova/i }));
  expect(await screen.findByText(/pedido recebido/i)).toBeInTheDocument();
  expect(saveDocument).not.toHaveBeenCalled();
});

test("envio rápido demais (robô) não grava nada", async () => {
  render(<ScheduleForm defaultOccasion="noivas" minFillMs={60_000} />);
  await fillValid();
  await userEvent.click(screen.getByRole("button", { name: /agendar minha prova/i }));
  expect(await screen.findByText(/pedido recebido/i)).toBeInTheDocument();
  expect(saveDocument).not.toHaveBeenCalled();
});

test("segundo envio em menos de 1 minuto oferece o WhatsApp em vez de gravar de novo", async () => {
  render(<ScheduleForm defaultOccasion="noivas" minFillMs={0} />);
  await fillValid();
  await userEvent.click(screen.getByRole("button", { name: /agendar minha prova/i }));
  await screen.findByText(/pedido recebido/i);
  await userEvent.click(screen.getByRole("button", { name: /novo agendamento/i }));
  await fillValid();
  await userEvent.click(screen.getByRole("button", { name: /agendar minha prova/i }));
  expect(await screen.findByText(/acabou de enviar/i)).toBeInTheDocument();
  expect(saveDocument).toHaveBeenCalledTimes(1);
});

test("se o banco falhar, oferece enviar pelo WhatsApp", async () => {
  saveDocument.mockImplementationOnce(() => Promise.reject(new Error("quota")));
  jest.spyOn(console, "error").mockImplementation(() => {});
  render(<ScheduleForm defaultOccasion="noivas" minFillMs={0} />);
  await fillValid();
  await userEvent.click(screen.getByRole("button", { name: /agendar minha prova/i }));
  const link = await screen.findByRole("link", { name: /enviar pelo whatsapp/i });
  expect(decodeURIComponent(link.getAttribute("href"))).toContain("Sou Bia");
  console.error.mockRestore();
});
