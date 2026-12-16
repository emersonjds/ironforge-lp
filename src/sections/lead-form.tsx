export const ENDPOINT =
  process.env.LEADS_API_URL ??
  "https://api-production-2a7c791b.up.railway.app/leads";

const STUDENT_RANGES = [
  ["1-15", "Até 15"],
  ["16-40", "16 a 40"],
  ["41-100", "41 a 100"],
  ["101-250", "101 a 250"],
  ["250+", "Mais de 250"],
] as const;

const LABEL_CLASS = "font-semibold text-on-primary";
const FIELD_CLASS =
  "mt-2 block min-h-12 w-full rounded-[10px] border-2 border-on-primary bg-white px-4 text-base text-on-primary aria-[invalid=true]:border-[3px] aria-[invalid=true]:border-dashed";
export const BUTTON_CLASS =
  "inline-flex min-h-14 w-full items-center justify-center rounded-[14px] bg-on-primary px-7 text-center font-display text-primary text-xl uppercase tracking-[0.03em] transition-transform duration-150 ease-snap hover:-translate-y-0.5 active:translate-y-px disabled:cursor-wait disabled:opacity-80";
const STEP_CLASS = "grid min-w-0 gap-5";
const STEP_LEGEND_CLASS =
  "mb-5 font-semibold text-on-primary text-sm uppercase tracking-[0.12em]";

export const NameField = () => (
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
);

export const EmailField = () => (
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
);

export const WhatsappField = () => (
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
);

const RangeSelect = () => (
  <label className={LABEL_CLASS}>
    Quantos alunos você atende?
    <select
      name="studentRange"
      required
      defaultValue=""
      className={`${FIELD_CLASS} pr-12`}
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
);

const RangeChips = () => (
  <fieldset className="min-w-0">
    <legend className={LABEL_CLASS}>Quantos alunos você atende?</legend>
    <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {STUDENT_RANGES.map(([value, label]) => (
        <label
          key={value}
          className="relative flex min-h-12 items-center justify-center rounded-[10px] border-2 border-on-primary bg-white px-3 font-semibold text-on-primary has-checked:bg-on-primary has-checked:text-primary"
        >
          <input
            name="studentRange"
            type="radio"
            value={value}
            required
            className="absolute inset-0 cursor-pointer appearance-none rounded-[10px]"
          />
          {label}
        </label>
      ))}
    </div>
  </fieldset>
);

export const Honeypot = () => (
  <div aria-hidden="true" className="absolute -left-[9999px] size-px">
    <label>
      Site
      <input name="website" type="text" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

export const Consent = ({ topic = "o acesso antecipado" }) => (
  <label className="flex min-h-11 items-start gap-3 text-on-primary">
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
        className="py-1 font-semibold underline decoration-2 underline-offset-4"
      >
        Política de Privacidade
      </a>{" "}
      e em receber contato sobre {topic}.
    </span>
  </label>
);

const SubmitWithTrust = ({ label }: { label: string }) => (
  <div className="text-center text-on-primary text-sm">
    <p className="mb-3 font-semibold">
      30 dias grátis, sem cartão. Cancele quando quiser.
    </p>
    <button type="submit" disabled className={BUTTON_CLASS}>
      {label}
    </button>
    <p className="mt-3">Seus dados ficam só com o IronForge.</p>
    <p className="mt-1">Respondemos em até 1 dia útil.</p>
  </div>
);

export const FormStatus = () => (
  <>
    <p
      data-lead-status
      aria-live="polite"
      className="font-semibold text-on-primary"
    />
    <noscript>
      <p className="text-on-primary">
        Ative o JavaScript do navegador para enviar o formulário.
      </p>
    </noscript>
  </>
);

const SingleStepFields = () => (
  <>
    <NameField />
    <EmailField />
    <WhatsappField />
    <RangeSelect />
    <Honeypot />
    <Consent />
    <SubmitWithTrust label="Quero meu acesso antecipado" />
  </>
);

const TwoStepFields = () => (
  <>
    <fieldset data-step className={STEP_CLASS}>
      <legend tabIndex={-1} className={STEP_LEGEND_CLASS}>
        Passo 1 de 2
      </legend>
      <RangeChips />
      <EmailField />
      <button type="button" data-next className={BUTTON_CLASS}>
        Continuar
      </button>
    </fieldset>
    <fieldset data-step className={STEP_CLASS}>
      <legend tabIndex={-1} className={STEP_LEGEND_CLASS}>
        Passo 2 de 2
      </legend>
      <NameField />
      <WhatsappField />
      <Honeypot />
      <Consent />
      <SubmitWithTrust label="Garantir minha vaga" />
      <button
        type="button"
        data-back
        className="mx-auto min-h-11 px-3 font-semibold text-on-primary underline decoration-2 underline-offset-4"
      >
        Voltar
      </button>
    </fieldset>
  </>
);

export const LeadForm = ({
  steps = false,
  audience,
}: {
  steps?: boolean;
  audience?: "coach";
}) => (
  <div className="w-full text-left">
    <form
      data-lead-form
      data-steps={steps || undefined}
      data-audience={audience}
      data-endpoint={ENDPOINT}
      className="grid gap-5"
    >
      {steps ? <TwoStepFields /> : <SingleStepFields />}
      <FormStatus />
    </form>
    <p
      data-lead-success
      hidden
      tabIndex={-1}
      className="text-center font-display text-h3 text-on-primary uppercase"
    >
      Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.
    </p>
  </div>
);
