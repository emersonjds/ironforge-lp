import { BrandLink, IronForgeMark } from "@/components/brand-mark";
import { IphoneFrame } from "@/components/iphone-frame";
import { WorkoutMockup } from "@/components/mockups/app-mockups";
import { PillLink } from "@/components/pill";
import { DemoQr } from "@/components/showcase/demo-qr";
import { StoreBadges } from "@/components/showcase/store-badges";
import { COACH_CTA, COACH_HREF } from "@/content/cta";
import { FAQ } from "@/content/faq";
import { TESTIMONIALS } from "@/content/testimonials";
import { LeadForm } from "@/sections/lead-form";
import { PrimaryCta } from "./vitrine-hero";

const FAQ_PICKS = [
  "Quanto custa?",
  "Quem paga: o personal ou o aluno?",
  "Qual app usar para montar treino",
  "Posso montar periodização e progressão de carga?",
  "Quando as novidades chegam e como acompanho?",
];

const PHOTOS: Record<string, string> = {
  "Camila Brenzan": "testi-camila",
  "Thiago Valmoro": "testi-thiago",
};

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos" },
];

export const VitrineTryIt = () => (
  <section
    id="app-do-aluno"
    aria-labelledby="app-titulo"
    className="vitrine-section bg-surface"
  >
    <div className="vitrine-container grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div className="vitrine-try-phone mx-auto">
        <IphoneFrame>
          <WorkoutMockup />
        </IphoneFrame>
      </div>
      <div className="-order-1 lg:order-none">
        <h2 id="app-titulo" className="vitrine-h2 max-w-[22ch] text-fg">
          Veja o app do aluno{" "}
          <span className="text-primary">no seu celular agora</span>
        </h2>
        <p className="mt-4 text-(--muted) text-lg lg:hidden">
          Baixe e veja o que seu aluno vai ver.
        </p>
        <div className="mt-6 lg:hidden">
          <StoreBadges />
        </div>
        <div className="mt-8 hidden w-fit lg:block">
          <DemoQr />
          <p className="mt-4 text-[13px] text-fg tabular-nums">
            ★ 4,8 na App Store · ★ 4,7 no Google Play
          </p>
        </div>
        <p className="mt-4 text-(--muted) text-sm">
          Demonstração com aluno de exemplo.
        </p>
      </div>
    </div>
  </section>
);

export const VitrineProof = () => (
  <section aria-labelledby="prova-titulo" className="vitrine-section">
    <div className="vitrine-container grid gap-8 lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-4">
        <p
          aria-hidden="true"
          className="vitrine-number text-primary tabular-nums"
        >
          200+
        </p>
        <p className="mt-3 text-(--muted) text-sm">Piloto, dez/2026</p>
      </div>
      <div className="lg:col-span-7 lg:col-start-6">
        <h2 id="prova-titulo" className="vitrine-h2 max-w-[22ch] text-fg">
          Testado com{" "}
          <span className="text-primary">uma carteira de 200+ alunos</span>
        </h2>
        <div className="mt-5 flex items-center gap-6">
          <p className="max-w-[40ch] text-fg text-lg">
            Um personal com mais de 200 alunos usa o IronForge no piloto.
          </p>
          {/* biome-ignore lint/performance/noImgElement: static export, committed webp */}
          <img
            src="/photos/vitrine/trainer-tablet-480.webp"
            srcSet="/photos/vitrine/trainer-tablet-480.webp 480w, /photos/vitrine/trainer-tablet-960.webp 960w"
            sizes="240px"
            alt="Personal trainer consultando o tablet na academia"
            width={240}
            height={160}
            loading="lazy"
            decoding="async"
            className="hidden aspect-[3/2] w-60 rounded-2xl object-cover lg:block"
          />
        </div>
        <ul className="mt-8 grid gap-6 border-line border-t pt-8 md:grid-cols-2">
          {TESTIMONIALS.filter((person) => PHOTOS[person.name]).map(
            (person) => (
              <li key={person.name} className="flex flex-col">
                <blockquote className="text-fg">“{person.quote}”</blockquote>
                <div className="mt-auto flex items-center gap-3 pt-4">
                  {/* biome-ignore lint/performance/noImgElement: static export, committed webp */}
                  <img
                    src={`/photos/vitrine/${PHOTOS[person.name]}-480.webp`}
                    alt={`Foto de ${person.name}`}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="size-16 rounded-full object-cover"
                  />
                  <p className="grid min-h-[3lh] content-start text-sm">
                    <span className="font-bold text-fg">{person.name}</span>
                    <span className="text-(--muted)">
                      {person.role} · depoimento de exemplo
                    </span>
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
        <div className="mt-8">
          <PrimaryCta slot="proof" />
        </div>
      </div>
    </div>
  </section>
);

export const VitrineFaq = () => (
  <section
    id="perguntas"
    aria-labelledby="perguntas-titulo"
    className="vitrine-section bg-surface"
  >
    <div className="vitrine-container grid gap-6 lg:grid-cols-12 lg:gap-x-10">
      <h2
        id="perguntas-titulo"
        className="vitrine-h2 max-w-[22ch] text-fg lg:col-span-4"
      >
        Dúvidas de quem{" "}
        <span className="text-primary">atende muitos alunos</span>
      </h2>
      <div className="border-line border-t lg:col-span-7 lg:col-start-6">
        {FAQ_PICKS.map((pick) => {
          const item = FAQ.find((entry) => entry.question.startsWith(pick));
          return (
            item && (
              <details
                key={item.question}
                name="faq"
                className="faq-item border-line border-b"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-fg text-lg">
                  {item.question}
                  <span aria-hidden="true" className="faq-plus" />
                </summary>
                <p className="pb-5 text-(--muted)">{item.answer}</p>
              </details>
            )
          );
        })}
      </div>
    </div>
  </section>
);

export const VitrineForm = () => (
  <section
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
    className="vitrine-section overflow-x-clip"
  >
    <div className="vitrine-container grid items-center gap-10 lg:grid-cols-12">
      <div className="vitrine-form-card lg:col-span-6">
        <h2 id="acesso-titulo" className="vitrine-h2 max-w-[22ch]">
          Sua carteira inteira,{" "}
          <span className="vitrine-underline">um painel só</span>
        </h2>
        <p className="mt-3 mb-6 text-lg">
          30 dias grátis, sem cartão. Preço travado para quem entra agora.
        </p>
        <div data-slot="lead-form">
          <LeadForm steps />
        </div>
      </div>
      <p aria-hidden="true" className="vitrine-wordmark lg:col-span-6">
        <span className="vitrine-wordmark-mark">
          <IronForgeMark size={48} />
        </span>
        <span>Iron</span>
        <span>Forge</span>
      </p>
    </div>
  </section>
);

export const VitrineFooter = () => (
  <footer className="border-line border-t">
    <div className="vitrine-container flex flex-col gap-4 py-10 lg:flex-row lg:items-center lg:justify-between">
      <BrandLink />
      <nav aria-label="Documentos legais">
        <ul className="flex flex-wrap gap-x-6">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-fg text-sm underline underline-offset-4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-(--muted) text-sm">
        © 2026 IronForge · Feito para personal trainers no Brasil.
      </p>
    </div>
  </footer>
);

export const VitrineStickyCta = () => (
  <div
    data-cta="sticky"
    className="sticky-cta sticky bottom-0 z-40 flex flex-col gap-1 bg-base px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-center shadow-[0_-8px_24px_rgb(0_0_0/0.08)] md:hidden"
  >
    <p className="text-(--muted) text-xs">30 dias grátis, sem cartão</p>
    <PillLink href={COACH_HREF} variant="compact">
      {COACH_CTA}
    </PillLink>
  </div>
);
