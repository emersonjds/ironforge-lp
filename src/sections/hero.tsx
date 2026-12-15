import { CtaLink } from "@/components/cta-link";
import { DeviceFrame } from "@/components/device-frame";
import { ScreenImage } from "@/components/screen-image";
import { SectionWrapper } from "@/components/section-wrapper";

export const Hero = () => (
  <SectionWrapper aria-labelledby="hero-titulo" className="bg-white">
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <h1
          id="hero-titulo"
          className="text-balance font-bold text-5xl text-brand-500 leading-tight tracking-tight md:text-6xl"
        >
          Menos planilha. Mais aluno treinando.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-gray-700 text-lg leading-relaxed">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CtaLink href="#acesso-antecipado">
            Quero testar com meus alunos
          </CtaLink>
          <CtaLink href="#como-funciona" variant="secondary">
            Ver como funciona
          </CtaLink>
        </div>
        <p className="mt-6 text-gray-700 text-sm">
          Feito com um personal de verdade, para personais de verdade.
        </p>
      </div>
      <figure>
        <DeviceFrame kind="laptop">
          <ScreenImage
            name="panel-students"
            alt="Painel do personal com a lista de alunos, objetivo e nível de cada um"
            width={720}
            height={450}
            priority
          />
        </DeviceFrame>
        <figcaption className="mt-3 text-center text-gray-700 text-sm">
          Dados de exemplo
        </figcaption>
      </figure>
    </div>
  </SectionWrapper>
);
