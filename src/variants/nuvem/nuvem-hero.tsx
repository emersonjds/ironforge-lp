import { ArrowRightLight } from "@/components/icons/phosphor";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { SectionWrapper } from "@/components/section-wrapper";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";

const CHIPS = [
  "Treino parcial conta",
  "Ficha para a turma toda",
  "30 dias grátis",
];

export const NuvemHero = () => (
  <SectionWrapper
    aria-labelledby="hero-titulo"
    className="hero-glow relative overflow-hidden pt-4 lg:pt-10"
  >
    <div className="grid items-center lg:grid-cols-[3fr_2fr] lg:gap-16">
      <div className="contents text-center lg:block">
        <p className="text-(--muted) text-sm tracking-[0.04em]">
          Para personal trainers
        </p>
        <h1
          id="hero-titulo"
          className="mx-auto mt-2 max-w-[14ch] text-balance font-serif text-nuvem-hero text-fg lg:mt-4"
        >
          Menos planilha. <em>Mais aluno treinando.</em>
        </h1>
        <p className="order-2 mx-auto mt-6 max-w-[52ch] text-pretty text-(--muted) text-lead lg:order-none">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="order-2 mt-6 flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center lg:order-none lg:mt-9">
          <div className="grid justify-items-center gap-2">
            <a href={COACH_HREF} className="nuvem-cta min-h-14 px-7">
              {COACH_CTA}
              <ArrowRightLight />
            </a>
            <p className="text-(--muted) text-sm">{COACH_CTA_SUBLABEL}</p>
          </div>
          <a
            href="#como-funciona"
            className="nuvem-header-cta inline-flex min-h-14 items-center px-4"
          >
            Ver como funciona
          </a>
        </div>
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
