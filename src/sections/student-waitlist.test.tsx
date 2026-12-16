import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LeadForm } from "./lead-form";
import { StudentWaitlist } from "./student-waitlist";

const SCRIPT = readFileSync("public/lead-form.js", "utf8");

const reply = () => Promise.resolve(new Response("{}", { status: 202 }));

const stubFetch = () => {
  const fetchMock = vi.fn((_url: string, _init: RequestInit) => reply());
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

const bodyOf = (fetchMock: ReturnType<typeof stubFetch>, call = 0) =>
  JSON.parse(String(fetchMock.mock.calls[call][1].body));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("student waitlist", () => {
  it("renders the student copy with an athlete form and no student range", () => {
    const { container } = render(<StudentWaitlist />);
    expect(container.querySelector("section")).toHaveAttribute(
      "id",
      "lista-aluno",
    );
    expect(
      screen.getByRole("heading", {
        name: "Treina com personal? O app é grátis para você.",
      }),
    ).toBeVisible();
    const form = container.querySelector("form");
    expect(form).toHaveAttribute("data-audience", "athlete");
    expect(container.querySelector('[name="studentRange"]')).toBeNull();
    expect(container.querySelector('input[name="website"]')).not.toBeNull();
    expect(screen.getByRole("checkbox")).toBeRequired();
    expect(screen.getByRole("button", { name: "Quero o app" })).toBeVisible();
    expect(
      screen.getByRole("link", {
        name: "Seu personal ainda não usa? Mande para ele.",
      }),
    ).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\/\?text=/),
    );
  });

  it("posts an athlete payload without the student range", async () => {
    const fetchMock = stubFetch();
    render(<StudentWaitlist />);
    new Function(SCRIPT)();
    fireEvent.change(screen.getByLabelText("Nome"), {
      target: { value: "Bia" },
    });
    fireEvent.change(screen.getByLabelText("E-mail"), {
      target: { value: "bia@example.com" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Quero o app" }));
    await screen.findByText(
      "Pronto! Você está na lista. Avisamos por e-mail quando o app abrir para você.",
    );
    expect(bodyOf(fetchMock)).toEqual({
      name: "Bia",
      email: "bia@example.com",
      consent: true,
      website: "",
      source: "lp",
      audience: "athlete",
    });
  });

  it("sends audience coach from a coach form next to the student form", async () => {
    const fetchMock = stubFetch();
    const { container } = render(
      <>
        <LeadForm audience="coach" />
        <StudentWaitlist />
      </>,
    );
    new Function(SCRIPT)();
    const coach = container.querySelector(
      '[data-audience="coach"]',
    ) as HTMLFormElement;
    const field = (name: string) =>
      coach.elements.namedItem(name) as HTMLInputElement;
    fireEvent.change(field("name"), { target: { value: "Ana" } });
    fireEvent.change(field("email"), { target: { value: "ana@example.com" } });
    fireEvent.change(field("studentRange"), { target: { value: "16-40" } });
    fireEvent.click(field("consent"));
    fireEvent.submit(coach);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(bodyOf(fetchMock)).toEqual({
      name: "Ana",
      email: "ana@example.com",
      studentRange: "16-40",
      consent: true,
      website: "",
      source: "lp",
      audience: "coach",
    });
  });
});
