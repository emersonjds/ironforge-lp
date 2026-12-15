const ENDPOINT =
  process.env.LEADS_API_URL ??
  "https://api-production-2a7c791b.up.railway.app/leads";

const STUDENT_RANGES = [
  ["1-15", "Até 15"],
  ["16-40", "16 a 40"],
  ["41-100", "41 a 100"],
  ["101-250", "101 a 250"],
  ["250+", "Mais de 250"],
] as const;

const LABEL_CLASS = "font-semibold text-ink";
const FIELD_CLASS =
  "mt-2 block min-h-12 w-full rounded-[10px] border-2 border-ink bg-white px-4 text-base text-ink aria-[invalid=true]:border-[3px] aria-[invalid=true]:border-dashed";

export const LeadForm = () => (
  <div className="max-w-xl">
    <form data-lead-form data-endpoint={ENDPOINT} className="grid gap-5">
      <label className={LABEL_CLASS}>
        Nome
        <input
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={120}
          autoComplete="name"
          className={FIELD_CLASS}
        />
      </label>
      <label className={LABEL_CLASS}>
        E-mail
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={FIELD_CLASS}
        />
      </label>
      <label className={LABEL_CLASS}>
        WhatsApp (opcional)
        <input
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="(?:[\s\(\)\+\-]*\d){10,13}[\s\(\)\+\-]*"
          className={FIELD_CLASS}
        />
      </label>
      <label className={LABEL_CLASS}>
        Quantos alunos você atende?
        <select
          name="studentRange"
          required
          defaultValue=""
          className={FIELD_CLASS}
        >
          <option value="" disabled>
            Selecione
          </option>
          {STUDENT_RANGES.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px">
        <label>
          Site
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex min-h-11 items-start gap-3 text-ink">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 size-6 shrink-0 accent-ink"
        />
        <span>
          Concordo com a{" "}
          <a
            href="/privacidade/"
            className="font-semibold underline decoration-2 underline-offset-4"
          >
            Política de Privacidade
          </a>{" "}
          e em receber contato sobre o acesso antecipado.
        </span>
      </label>
      <div>
        <button
          type="submit"
          disabled
          className="inline-flex min-h-14 w-full items-center justify-center rounded-[14px] bg-ink px-7 text-center font-display text-lime text-xl uppercase tracking-[0.03em] transition-transform duration-150 ease-snap hover:-translate-y-0.5 active:translate-y-px disabled:cursor-wait disabled:opacity-80 sm:w-auto"
        >
          Quero meu acesso antecipado
        </button>
        <p className="mt-3 text-ink text-sm">
          Sem cartão. Sem spam. Avisamos por e-mail quando sua vaga abrir.
        </p>
      </div>
      <p
        data-lead-status
        aria-live="polite"
        className="font-semibold text-ink"
      />
      <noscript>
        <p className="text-ink">
          Ative o JavaScript do navegador para enviar o formulário.
        </p>
      </noscript>
    </form>
    <p
      data-lead-success
      hidden
      tabIndex={-1}
      className="font-display text-h3 text-ink uppercase"
    >
      Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.
    </p>
  </div>
);
