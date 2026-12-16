import { CtaLink, DualCta } from "@/components/cta-link";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { SectionWrapper } from "@/components/section-wrapper";
import { CTA_HELPER } from "@/content/cta";

const CHIPS = [
  "Treino parcial conta",
  "Ficha para a turma toda",
  "30 dias grátis",
];

export const Hero = ({ dual = false }: { dual?: boolean }) => (
  <SectionWrapper
    theme="dark"
    aria-labelledby="hero-titulo"
    className="hero-glow relative overflow-hidden pt-4 lg:pt-12"
  >
    <div className="grid items-center lg:grid-cols-[3fr_2fr] lg:gap-12">
      <div className="contents lg:block">
        <p className="font-semibold text-primary text-sm uppercase tracking-[0.12em]">
          Para personal trainers
        </p>
        <h1
          id="hero-titulo"
          className="mt-2 font-display lg:mt-4 text-hero uppercase tracking-[0.005em]"
        >
          Menos planilha. Mais aluno{" "}
          <span className="text-outline">treinando.</span>
        </h1>
        <p className="order-2 mt-6 max-w-[62ch] lg:order-none lg:mt-6 text-pretty text-lead text-subtle">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        {dual ? (
          <div className="order-2 mt-5 lg:order-none lg:mt-8">
            <div className="grid max-w-[560px] gap-4 sm:grid-cols-2">
              <DualCta />
            </div>
            <p className="mt-4 font-semibold text-fg">{CTA_HELPER}</p>
          </div>
        ) : (
          <div className="order-2 mt-5 flex flex-col lg:order-none gap-3 sm:flex-row sm:gap-4 lg:mt-8 sm:items-center">
            <CtaLink href="#acesso-antecipado">
              Quero meu acesso antecipado
            </CtaLink>
            <CtaLink
              href="#como-funciona"
              variant="secondary"
              className="text-fg decoration-primary"
            >
              Ver como funciona
            </CtaLink>
          </div>
        )}
        <p className="order-last mt-6 border-primary border-y-2 py-3 font-display text-fg text-lg uppercase tracking-[0.04em]">
          30 dias grátis, sem cartão. Preço fundador travado para os 100
          primeiros.
        </p>
      </div>
      <div className="hero-stage relative order-1 mx-auto mt-6 w-[min(62vw,260px)] lg:order-none lg:mt-0 lg:w-[min(100%,260px)] xl:w-[min(100%,290px)]">
        <div className="hero-crop">
          <div className="hero-phone">
            <IphoneFrame>
              <AppHomeMockup />
            </IphoneFrame>
          </div>
        </div>
        {CHIPS.map((chip) => (
          <span key={chip} aria-hidden="true" className="hero-chip">
            {chip}
          </span>
        ))}
      </div>
    </div>
  </SectionWrapper>
);
