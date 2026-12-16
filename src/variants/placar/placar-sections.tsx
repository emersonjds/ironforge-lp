import { BigWordmark, BrandLink } from "@/components/brand-mark";
import { ChatsCircleFill, TableFill } from "@/components/icons/phosphor";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { PlanBuilderMockup } from "@/components/mockups/panel-mockups";
import { PillLink } from "@/components/pill";
import { AvatarStack } from "@/components/showcase/avatar-stack";
import { PhoneFan } from "@/components/showcase/phone-fan";
import { Sticker } from "@/components/showcase/sticker";
import { StoreBadges } from "@/components/showcase/store-badges";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";
import { FAQ } from "@/content/faq";
import { PLANS } from "@/content/product";
import { TESTIMONIALS } from "@/content/testimonials";
import { LeadForm } from "@/sections/lead-form";

const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#precos", label: "Preços" },
  { href: "#perguntas", label: "Dúvidas" },
];

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos" },
];

const Sublabel = ({ className = "text-(--muted)" }) => (
  <p
    className={`mt-2 flex items-center gap-1.5 font-medium text-sm ${className}`}
  >
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
      <path
        d="M3 8.5 6.5 12 13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {COACH_CTA_SUBLABEL}
  </p>
);

const PrimaryCta = ({
  slot,
  sublabel,
}: {
  slot: string;
  sublabel?: string;
}) => (
  <div data-cta={slot}>
    <PillLink href={COACH_HREF}>{COACH_CTA}</PillLink>
    <Sublabel className={sublabel} />
  </div>
);

export const PlacarHeader = () => (
  <header className="sticky top-0 z-40 h-14 text-fg md:h-16">
    <div className="site-header-pill">
      <div className="placar-container flex w-full items-center justify-between gap-4">
        <BrandLink />
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-3 font-semibold text-(--muted) text-sm hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <PillLink href={COACH_HREF} variant="compact">
          Acesso antecipado
        </PillLink>
      </div>
    </div>
  </header>
);

const HERO_SUB =
  "Monte e periodize no painel. O aluno abre o app, vê o treino do dia com vídeo e treina. Você para de mandar ficha por mensagem.";

export const PlacarHero = () => (
  <section
    aria-labelledby="hero-titulo"
    className="placar-hero overflow-x-clip"
  >
    <div className="placar-container flex flex-col items-start lg:items-center lg:text-center">
      <p className="rounded-full bg-primary px-3 py-1 font-bold text-[13px] text-on-primary">
        30 dias grátis · sem cartão
      </p>
      <h1
        id="hero-titulo"
        className="placar-h1 mt-3 max-w-[18ch] text-balance text-fg"
      >
        Sua ficha chega para <span className="text-accent">200 alunos</span>{" "}
        numa atribuição só.
      </h1>
      <p className="mt-4 hidden max-w-[56ch] text-(--muted) text-lg lg:block">
        {HERO_SUB}
      </p>
      <div className="mt-4 flex w-full flex-col gap-2 md:w-auto md:flex-row md:items-start lg:mt-6">
        <PrimaryCta slot="hero" />
        <PillLink href="#como-funciona" variant="secondary">
          Ver como funciona
        </PillLink>
      </div>
      <div className="mt-5 hidden lg:block">
        <AvatarStack />
      </div>
    </div>
    <div className="placar-fan-band mt-6 lg:mt-10">
      <div className="hero-crop">
        <div className="hero-phone relative">
          <PhoneFan />
          <Sticker
            rotate={6}
            decorative
            className="absolute top-6 right-[calc(50%-120px)] z-10 lg:right-[calc(50%-170px)]"
          >
            Treino de hoje · 5 s
          </Sticker>
          <Sticker
            rotate={-5}
            className="absolute top-24 left-2 z-10 lg:left-6"
          >
            Parcial conta ✓
          </Sticker>
          <Sticker
            soon
            rotate={3}
            className="absolute top-56 right-2 z-10 lg:right-0"
          >
            1 toque por série · em breve
          </Sticker>
        </div>
      </div>
    </div>
    <div className="placar-container mt-6 lg:hidden">
      <p className="text-(--muted)">{HERO_SUB}</p>
      <div className="mt-5">
        <AvatarStack />
      </div>
    </div>
  </section>
);

const DocIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="size-6 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinejoin="round"
  >
    <path d="M6 2h8l5 5v15H6z M14 2v5h5" />
  </svg>
);

const ENEMIES = [
  { icon: <TableFill />, text: "Planilha que você copia aluno por aluno." },
  { icon: <DocIcon />, text: "PDF que o aluno perde no meio das conversas." },
  {
    icon: <ChatsCircleFill />,
    text: "WhatsApp cheio de “qual é o treino de hoje?”.",
  },
];

export const PlacarEnemy = () => (
  <section aria-labelledby="inimigo-titulo" className="placar-section">
    <div className="placar-container grid gap-6 lg:grid-cols-12 lg:gap-x-10">
      <h2
        id="inimigo-titulo"
        className="placar-h2 max-w-[22ch] text-fg lg:col-span-5"
      >
        Planilha, PDF e WhatsApp{" "}
        <span className="text-accent">não são um sistema.</span>
      </h2>
      <ul className="divide-y divide-line lg:col-span-6 lg:col-start-7">
        {ENEMIES.map((enemy) => (
          <li
            key={enemy.text}
            className="flex min-h-[72px] items-center gap-4 py-3 text-fg text-lg"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
              {enemy.icon}
            </span>
            {enemy.text}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const ROUNDS = [
  {
    round: "Enviar o treino da semana",
    enemy: "40 mensagens",
    ironforge: "1 atribuição",
  },
  {
    round: "Aluno achar o treino do dia",
    enemy: "1 pergunta por aluno",
    ironforge: "0, abre no app",
  },
  {
    round: "Treino feito pela metade",
    enemy: "não conta",
    ironforge: "conta na frequência",
  },
  {
    round: "Vídeo do exercício",
    enemy: "link solto",
    ironforge: "em cada exercício",
  },
  {
    round: "Tempo por semana*",
    enemy: "~1h20",
    ironforge: "minutos",
    final: true,
  },
];

export const PlacarScoreboard = () => (
  <section
    id="como-funciona"
    aria-labelledby="placar-titulo"
    className="placar-section placar-board overflow-x-clip"
  >
    <div className="placar-container relative">
      <div className="placar-board-phone" aria-hidden="true">
        <IphoneFrame>
          <AppHomeMockup />
        </IphoneFrame>
      </div>
      <h2 id="placar-titulo" className="placar-h2 max-w-[22ch] text-white">
        O placar da sua semana{" "}
        <span className="text-primary">com 40 alunos</span>
      </h2>
      <div className="mt-6 lg:mt-10">
        <p className="placar-row placar-row-head">
          <span className="placar-round" />
          <span data-side="enemy">Planilha + WhatsApp</span>
          <span>IronForge</span>
        </p>
        {ROUNDS.map((round) => (
          <p
            key={round.round}
            data-round
            className={`placar-row ${round.final ? "placar-row-final" : ""}`}
          >
            <span className="placar-round">{round.round}</span>
            <span data-side="enemy" className="placar-enemy tabular-nums">
              {round.enemy}
            </span>
            <span
              data-side="ironforge"
              className="placar-ironforge tabular-nums"
            >
              {round.final ? `→ ${round.ironforge}` : round.ironforge}
            </span>
          </p>
        ))}
        <p className="mt-4 text-[13px] text-white/70">
          *Estimativa de exemplo: 2 min por ficha enviada à mão × 40 alunos.
          Placeholder para aprovação.
        </p>
      </div>
      <div className="mt-8">
        <PrimaryCta slot="scoreboard" sublabel="text-white" />
      </div>
    </div>
  </section>
);

const MOVES = [
  {
    title: "1 · Monte",
    text: "Ficha com periodização por blocos e vídeos de execução.",
  },
  {
    title: "2 · Atribua",
    text: "Para um aluno ou para a turma inteira de uma vez (Pro). Cada aluno recebe uma cópia congelada.",
  },
  {
    title: "3 · Acompanhe",
    text: "Histórico e mapa de frequência de cada aluno, inclusive o treino parcial.",
  },
];

export const PlacarMoves = () => (
  <section aria-labelledby="movimentos-titulo" className="placar-section">
    <div className="placar-container">
      <h2 id="movimentos-titulo" className="placar-h2 max-w-[22ch] text-fg">
        Três movimentos{" "}
        <span className="text-accent">e a turma está treinando</span>
      </h2>
      <ol className="placar-moves mt-6 lg:mt-10">
        {MOVES.map((move, index) => (
          <li key={move.title} className="placar-move">
            <span
              aria-hidden="true"
              className="placar-move-number tabular-nums"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-bold text-fg text-xl">{move.title}</h3>
              <p className="mt-1 text-(--muted)">{move.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="placar-browser mx-auto mt-12 hidden lg:block">
        <PlanBuilderMockup />
      </div>
    </div>
  </section>
);

export const PlacarTestimonials = () => (
  <section
    aria-labelledby="depoimentos-titulo"
    className="placar-section overflow-x-clip"
  >
    <div className="placar-container">
      <h2 id="depoimentos-titulo" className="placar-h2 max-w-[22ch] text-fg">
        Quem já trocou <span className="text-accent">a planilha</span>
      </h2>
      <p className="mt-3 text-(--muted) text-sm">
        Depoimentos de exemplo · placeholder para aprovação
      </p>
      <ul className="placar-testis mt-6 lg:mt-10">
        {TESTIMONIALS.map((person, index) => (
          <li key={person.name} className="placar-testi">
            {/* biome-ignore lint/performance/noImgElement: static export, committed webp */}
            <img
              src={`/photos/placar/testi-${index + 1}-480.webp`}
              srcSet={`/photos/placar/testi-${index + 1}-480.webp 480w, /photos/placar/testi-${index + 1}-960.webp 960w`}
              sizes="(min-width: 1024px) 360px, 85vw"
              alt={`Foto de ${person.name}, ${person.role.toLowerCase()}`}
              width={480}
              height={600}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <p className="mt-4 font-extrabold text-2xl text-accent tabular-nums">
              {person.stat}
            </p>
            <blockquote className="mt-3 text-fg">“{person.quote}”</blockquote>
            <p className="mt-3 text-sm">
              <span className="font-bold text-fg">{person.name}</span>
              <span className="block text-(--muted)">
                {person.role} · {person.city} · {person.students} alunos
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const PLAN_LINES: Record<string, string> = {
  Grátis: "até 2 alunos",
  Essencial: "ilimitados",
  Pro: "ilimitados + turma inteira",
};

export const PlacarPrices = () => (
  <section
    id="precos"
    aria-labelledby="precos-titulo"
    className="placar-section placar-prices bg-surface"
  >
    <div className="placar-container placar-price-board">
      <h2 id="precos-titulo" className="placar-h2 max-w-[22ch] text-fg">
        Preço no placar, <span className="text-accent">sem letra miúda</span>
      </h2>
      <fieldset className="mt-6 flex flex-wrap justify-center gap-2">
        <legend className="sr-only">Cobrança</legend>
        <label className="placar-choice">
          <input
            type="radio"
            name="cobranca"
            id="mensal"
            defaultChecked
            className="sr-only"
          />
          Mensal
        </label>
        <label className="placar-choice">
          <input type="radio" name="cobranca" id="anual" className="sr-only" />
          Anual (pague 10, use 12)
        </label>
      </fieldset>
      <ol className="mt-6 divide-y divide-line border-line border-y">
        {PLANS.map((plan, index) => (
          <li
            key={plan.name}
            data-plan={plan.name}
            className={`placar-plan ${plan.recommended ? "placar-plan-pro" : ""}`}
          >
            <span className="text-(--muted) tabular-nums">{index + 1}</span>
            <span>
              <span className="flex flex-wrap items-center gap-2 font-bold text-fg text-xl">
                {plan.name}
                {plan.recommended && <Sticker rotate={-3}>Recomendado</Sticker>}
              </span>
              <span className="block text-(--muted) text-sm">
                {PLAN_LINES[plan.name]}
              </span>
            </span>
            <span className="placar-price tabular-nums">
              <span className="placar-monthly">
                {plan.monthly}
                {plan.monthly !== "R$ 0" && (
                  <small className="font-semibold text-base">/mês</small>
                )}
              </span>
              <span className="placar-annual">
                {plan.annual}
                {plan.annual !== "R$ 0" && (
                  <small className="font-semibold text-base">/ano</small>
                )}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-(--muted) text-sm">
        Sem taxa de adesão. O aluno não paga nada. Rede para academias · em
        breve.
      </p>
      <div className="mt-6">
        <PrimaryCta slot="prices" />
      </div>
    </div>
  </section>
);

const FAQ_PICKS = [
  "Quanto custa?",
  "Tem teste grátis?",
  "Quem paga: o personal ou o aluno?",
  "Como atender mais alunos sem perder qualidade?",
  "O IronForge é para personal ou para academia?",
];

export const PlacarFaq = () => (
  <section
    id="perguntas"
    aria-labelledby="perguntas-titulo"
    className="placar-section"
  >
    <div className="placar-container grid gap-6 lg:grid-cols-12 lg:gap-x-10">
      <h2
        id="perguntas-titulo"
        className="placar-h2 max-w-[22ch] text-fg lg:col-span-4"
      >
        Dúvidas de quem <span className="text-accent">está decidindo</span>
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

export const PlacarForm = () => (
  <>
    <section
      id="acesso-antecipado"
      aria-labelledby="acesso-titulo"
      className="placar-section bg-surface"
    >
      <div className="placar-container">
        <div className="placar-form-card mx-auto">
          <h2 id="acesso-titulo" className="placar-h2 max-w-[22ch] text-fg">
            Vire o placar{" "}
            <span className="text-accent">a partir desta semana</span>
          </h2>
          <p className="mt-3 mb-6 text-(--muted) text-lg">
            Deixe nome e e-mail. Avisamos quando seu acesso abrir.
          </p>
          <div data-slot="lead-form">
            <LeadForm steps />
          </div>
        </div>
      </div>
    </section>
    <div className="placar-wordmark overflow-hidden">
      <div className="placar-container">
        <BigWordmark />
      </div>
    </div>
  </>
);

export const PlacarFooter = () => (
  <footer className="border-line border-t">
    <div className="placar-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-bold text-fg text-lg">IronForge</p>
        <p className="text-(--muted) text-sm">
          © 2026 IronForge · Feito para personal trainers no Brasil.
        </p>
      </div>
      <div>
        <p className="mb-2 font-semibold text-fg text-sm">
          Seu aluno baixa aqui
        </p>
        <StoreBadges />
      </div>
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
    </div>
  </footer>
);

export const PlacarStickyCta = () => (
  <div
    data-cta="sticky"
    className="sticky-cta sticky bottom-0 z-40 flex flex-col gap-1 bg-base px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-center shadow-[0_-8px_24px_rgb(0_0_0/0.08)] md:hidden"
  >
    <p className="text-(--muted) text-xs">{COACH_CTA_SUBLABEL}</p>
    <PillLink href={COACH_HREF} variant="compact">
      {COACH_CTA}
    </PillLink>
  </div>
);
