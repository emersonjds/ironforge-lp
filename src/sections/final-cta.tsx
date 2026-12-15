import { SectionWrapper } from "@/components/section-wrapper";
import { LeadForm } from "./lead-form";

export const FinalCta = () => (
  <SectionWrapper
    id="acesso-antecipado"
    theme="lime"
    aria-labelledby="acesso-titulo"
  >
    <h2
      id="acesso-titulo"
      className="text-balance font-display text-h2 text-ink uppercase tracking-[0.01em]"
    >
      Seu próximo aluno já pode entrar sem mais uma planilha.
    </h2>
    <p className="mt-5 max-w-[62ch] text-ink text-lead">
      Entre na lista de acesso antecipado e teste com seus alunos.
    </p>
    <p className="mt-3 font-semibold text-ink">
      30 dias grátis, sem cartão. Preço fundador travado para os 100 primeiros.
    </p>
    <div data-slot="lead-form" className="mt-10">
      <LeadForm />
    </div>
  </SectionWrapper>
);
