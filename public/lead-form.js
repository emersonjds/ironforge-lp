(() => {
  const form = document.querySelector("[data-lead-form]");
  if (!form) return;
  const button = form.querySelector("button");
  const status = form.querySelector("[data-lead-status]");
  const messages = {
    422: "Confira os campos destacados e tente de novo.",
    429: "Muitas tentativas. Tente de novo em alguns minutos.",
  };
  button.disabled = false;

  const buildPayload = () => {
    const data = new FormData(form);
    const text = (name) => String(data.get(name) ?? "").trim();
    const whatsapp = text("whatsapp").replace(/\D/g, "");
    return {
      name: text("name"),
      email: text("email"),
      ...(whatsapp && { whatsapp }),
      studentRange: text("studentRange"),
      consent: true,
      website: text("website"),
      source: "lp",
    };
  };

  const markInvalid = (details) => {
    for (const issue of details?.issues ?? []) {
      const name = issue.instancePath?.slice(1) || issue.path?.[0];
      form.elements[name]?.setAttribute("aria-invalid", "true");
    }
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    for (const field of form.querySelectorAll("[aria-invalid]")) {
      field.removeAttribute("aria-invalid");
    }
    button.disabled = true;
    status.textContent = "";
    let code = 0;
    try {
      const response = await fetch(form.dataset.endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(buildPayload()),
      });
      code = response.status;
      if (code === 422) markInvalid((await response.json()).error?.details);
    } catch {}
    if (code === 202) {
      const success = form.nextElementSibling;
      form.remove();
      success.hidden = false;
      success.focus();
      return;
    }
    status.textContent =
      messages[code] ??
      "Não foi possível enviar agora. Tente de novo em instantes.";
    button.disabled = false;
  });
})();
