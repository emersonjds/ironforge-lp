import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LeadForm } from "./lead-form";

const ENDPOINT = "https://api-production-2a7c791b.up.railway.app/leads";
const SCRIPT = readFileSync("public/lead-form.js", "utf8");

const loadScript = () => {
  new Function(SCRIPT)();
};

const fillValidForm = () => {
  fireEvent.change(screen.getByLabelText("Nome"), {
    target: { value: "  Ana Souza " },
  });
  fireEvent.change(screen.getByLabelText("E-mail"), {
    target: { value: "ana@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/WhatsApp/), {
    target: { value: "(11) 98765-4321" },
  });
  fireEvent.change(screen.getByLabelText("Quantos alunos você atende?"), {
    target: { value: "16-40" },
  });
  fireEvent.click(screen.getByRole("checkbox"));
};

const submitWith = async (response: Promise<Response>) => {
  const fetchMock = vi.fn((_url: string, _init: RequestInit) => response);
  vi.stubGlobal("fetch", fetchMock);
  render(<LeadForm />);
  loadScript();
  fillValidForm();
  fireEvent.click(
    screen.getByRole("button", { name: "Quero meu acesso antecipado" }),
  );
  return fetchMock;
};

const reply = (status: number, body: unknown = {}) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("lead form markup", () => {
  it("labels every visible field", () => {
    render(<LeadForm />);
    for (const label of [
      "Nome",
      "E-mail",
      "WhatsApp (opcional)",
      "Quantos alunos você atende?",
    ]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    }
    expect(
      screen.getAllByRole("option").map((option) => option.textContent),
    ).toEqual([
      "Selecione",
      "Até 15",
      "16 a 40",
      "41 a 100",
      "101 a 250",
      "Mais de 250",
    ]);
    expect(
      screen.getByText("30 dias grátis, sem cartão. Cancele quando quiser."),
    ).toBeInTheDocument();
  });

  it("requires consent with a link to the privacy policy", () => {
    render(<LeadForm />);
    expect(screen.getByRole("checkbox")).toBeRequired();
    expect(
      screen.getByRole("link", { name: "Política de Privacidade" }),
    ).toHaveAttribute("href", "/privacidade/");
  });

  it("hides the honeypot from the accessibility tree", () => {
    const { container } = render(<LeadForm />);
    const honeypot = container.querySelector('input[name="website"]');
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot).toHaveAttribute("autocomplete", "off");
    expect(honeypot?.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.queryByRole("textbox", { name: /site/i })).toBeNull();
  });

  it("points the form at the leads endpoint", () => {
    const { container } = render(<LeadForm />);
    expect(container.querySelector("form")).toHaveAttribute(
      "data-endpoint",
      ENDPOINT,
    );
  });
});

describe("lead form script", () => {
  it("posts the payload and focuses the success message on 202", async () => {
    const fetchMock = await submitWith(reply(202, { status: "received" }));

    const success = await screen.findByText(
      "Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.",
    );
    await waitFor(() => expect(success).toHaveFocus());
    expect(document.querySelector("form")).toBeNull();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(ENDPOINT);
    expect(JSON.parse(String(init.body))).toEqual({
      name: "Ana Souza",
      email: "ana@example.com",
      whatsapp: "11987654321",
      studentRange: "16-40",
      consent: true,
      website: "",
      source: "lp",
    });
  });

  it("never sends an audience field, even from a tagged form", async () => {
    const fetchMock = vi.fn((_url: string, _init: RequestInit) =>
      reply(202, { status: "received" }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<LeadForm />);
    (document.querySelector("form") as HTMLFormElement).dataset.audience =
      "coach";
    loadScript();
    fillValidForm();
    fireEvent.click(
      screen.getByRole("button", { name: "Quero meu acesso antecipado" }),
    );
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    const [, init] = fetchMock.mock.calls[0];
    expect(JSON.parse(String(init.body))).not.toHaveProperty("audience");
  });

  it("marks the fields named by a 422", async () => {
    await submitWith(
      reply(422, {
        error: {
          code: "VALIDATION",
          message: "server text",
          details: { issues: [{ instancePath: "/email" }] },
        },
      }),
    );

    expect(
      await screen.findByText("Confira os campos destacados e tente de novo."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.queryByText("server text")).toBeNull();
  });

  it("asks to wait on 429", async () => {
    await submitWith(reply(429));
    expect(
      await screen.findByText(
        "Muitas tentativas. Tente de novo em alguns minutos.",
      ),
    ).toBeInTheDocument();
  });

  it("asks to retry on a network error and re-enables the button", async () => {
    await submitWith(Promise.reject(new TypeError("offline")));
    expect(
      await screen.findByText(
        "Não foi possível enviar agora. Tente de novo em instantes.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Quero meu acesso antecipado" }),
    ).toBeEnabled();
  });

  it("walks the two steps and posts the same payload as the single form", async () => {
    const fetchMock = vi.fn((_url: string, _init: RequestInit) =>
      reply(202, { status: "received" }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const { container } = render(<LeadForm steps />);
    loadScript();
    const [stepOne, stepTwo] = container.querySelectorAll("form > fieldset");
    expect(stepTwo).not.toBeVisible();

    const next = screen.getByRole("button", { name: "Continuar" });
    fireEvent.click(next);
    expect(stepTwo).not.toBeVisible();

    fireEvent.click(screen.getByRole("radio", { name: "16 a 40" }));
    fireEvent.click(next);
    expect(stepTwo).not.toBeVisible();

    fireEvent.change(screen.getByLabelText("E-mail"), {
      target: { value: "ana@example.com" },
    });
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    expect(stepOne).not.toBeVisible();
    expect(stepTwo).toBeVisible();
    expect(screen.getByText("Passo 2 de 2")).toHaveFocus();

    fireEvent.click(screen.getByRole("button", { name: "Voltar" }));
    expect(stepOne).toBeVisible();
    expect(screen.getByText("Passo 1 de 2")).toHaveFocus();
    fireEvent.click(next);

    fireEvent.change(screen.getByLabelText("Nome"), {
      target: { value: "  Ana Souza " },
    });
    fireEvent.change(screen.getByLabelText(/WhatsApp/), {
      target: { value: "(11) 98765-4321" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(
      screen.getByRole("button", { name: "Garantir minha vaga" }),
    );

    await screen.findByText(
      "Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.",
    );
    expect(JSON.parse(String(fetchMock.mock.calls[0][1].body))).toEqual({
      name: "Ana Souza",
      email: "ana@example.com",
      whatsapp: "11987654321",
      studentRange: "16-40",
      consent: true,
      website: "",
      source: "lp",
    });
  });

  it("does not post an invalid form", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<LeadForm />);
    loadScript();
    fireEvent.submit(document.querySelector("form") as HTMLFormElement);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
