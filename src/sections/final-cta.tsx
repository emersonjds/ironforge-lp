import { SectionWrapper } from "@/components/section-wrapper";
import { LeadForm } from "./lead-form";

export type CtaVariant = "a" | "b" | "c";

export const PROOF_CHIPS = [
  "Preço fundador travado para os 100 primeiros",
  "Feito com personal parceiro",
];

export const OFFER_CHECKLIST = [
  "30 dias grátis, sem cartão",
  "Treino com vídeo de execução",
  "Atribua a ficha a vários alunos de uma vez",
  "Cancele quando quiser",
];

const Heading = () => (
  <h2
    id="acesso-titulo"
    className="text-balance text-center font-display text-h2 text-on-primary uppercase tracking-[0.01em]"
  >
    Seu próximo aluno já pode entrar sem mais uma planilha.
  </h2>
);

const Lead = () => (
  <p className="mt-5 text-on-primary text-lead">
    Entre na lista de acesso antecipado e teste com seus alunos.
  </p>
);

const ProofChips = () => (
  <ul className="mt-5 flex flex-wrap justify-center gap-2">
    {PROOF_CHIPS.map((chip) => (
      <li
        key={chip}
        className="rounded-[2px] border-2 border-on-primary px-3 py-1 font-semibold text-on-primary text-sm"
      >
        {chip}
      </li>
    ))}
  </ul>
);

const OfferCard = () => (
  <div className="rounded-[2px] border-2 border-on-primary p-6 text-on-primary">
    <h3 className="font-display text-h3 uppercase">Preço fundador</h3>
    <p className="mt-3">
      Trave seu preço enquanto mantiver a assinatura (primeiros 100 personais).
    </p>
    <ul aria-label="O que você leva" className="mt-5 grid gap-3">
      {OFFER_CHECKLIST.map((line) => (
        <li key={line} className="flex items-start gap-3 font-semibold">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="mt-0.5 size-5 shrink-0"
          >
            <path
              d="M4 12l5 5L20 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
          {line}
        </li>
      ))}
    </ul>
  </div>
);

export const FinalCta = ({
  variant = "a",
  audience,
}: {
  variant?: CtaVariant;
  audience?: "coach";
}) =>
  variant === "c" ? (
    <SectionWrapper
      id="acesso-antecipado"
      theme="mint"
      aria-labelledby="acesso-titulo"
    >
      <div className="mx-auto max-w-[1100px]">
        <Heading />
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[2fr_3fr]">
          <OfferCard />
          <div data-slot="lead-form">
            <LeadForm audience={audience} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  ) : (
    <SectionWrapper
      id="acesso-antecipado"
      theme="lime"
      aria-labelledby="acesso-titulo"
    >
      <div className="mx-auto max-w-[560px] text-center">
        <Heading />
        <Lead />
        <ProofChips />
        <div data-slot="lead-form" className="mt-10">
          <LeadForm steps={variant === "b"} audience={audience} />
        </div>
      </div>
    </SectionWrapper>
  );
