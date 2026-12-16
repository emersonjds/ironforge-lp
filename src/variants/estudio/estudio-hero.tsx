import { CtaLink } from "@/components/cta-link";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { SectionWrapper } from "@/components/section-wrapper";

const CHIPS = [
  "Treino parcial conta",
  "Ficha para a turma toda",
  "30 dias grátis",
];

export const EstudioHero = () => (
  <SectionWrapper
    aria-labelledby="hero-titulo"
    className="hero-glow relative overflow-hidden pt-4 lg:pt-12"
  >
    <div className="grid items-center lg:grid-cols-[11fr_9fr] lg:gap-12">
      <div className="contents text-center lg:block">
        <p className="font-medium text-primary text-sm tracking-[0.04em]">
          Para personal trainers
        </p>
        <h1
          id="hero-titulo"
          className="mt-2 text-balance font-serif text-estudio-hero text-fg lg:mt-4"
        >
          Menos planilha. <em>Mais aluno treinando.</em>
        </h1>
        <p className="order-2 mx-auto mt-6 max-w-[52ch] text-pretty text-(--muted) text-lead lg:order-none">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="order-2 mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6 lg:order-none lg:mt-8">
          <a href="#acesso-antecipado" className="estudio-cta min-h-14 px-7">
            Quero meu acesso antecipado
            <span aria-hidden="true" className="cta-arrow">
              →
            </span>
          </a>
          <CtaLink
            href="#como-funciona"
            variant="secondary"
            className="text-fg decoration-primary"
          >
            Ver como funciona
          </CtaLink>
        </div>
        <p className="order-last mt-6 text-(--muted) text-sm">
          30 dias grátis · sem cartão · aluno não paga
        </p>
      </div>
      <div className="hero-stage relative order-1 mx-auto mt-10 w-[min(62vw,260px)] lg:order-none lg:mt-0 lg:w-[min(100%,260px)] xl:w-[min(100%,290px)]">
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
