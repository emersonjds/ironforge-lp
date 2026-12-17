import type { ReactNode } from "react";
import { nunitoFont } from "@/components/antes-fonts";
import { BigWordmark, BrandLink } from "@/components/brand-mark";
import { IphoneFrame } from "@/components/iphone-frame";
import {
  AppHomeMockup,
  ProgressMockup,
} from "@/components/mockups/app-mockups";
import {
  ChatMockup,
  FileMockup,
  SheetMockup,
} from "@/components/mockups/before-mockups";
import {
  AssignMockup,
  StudentsMockup,
} from "@/components/mockups/panel-mockups";
import { PillLink } from "@/components/pill";
import { AvatarStack } from "@/components/showcase/avatar-stack";
import { Sticker } from "@/components/showcase/sticker";
import { SkipLink } from "@/components/skip-link";
import { COACH_HREF } from "@/content/cta";
import { FAQ } from "@/content/faq";
import { structuredDataJson } from "@/content/structured-data";
import { LeadForm } from "@/sections/lead-form";
import { ManifestoStickyCta } from "@/variants/manifesto/manifesto-closing";
import { PrimaryCta } from "@/variants/manifesto/manifesto-hero";

const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#precos", label: "Preços" },
  { href: "#perguntas", label: "Dúvidas" },
];

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos" },
];

const FAQ_PICKS = [
  "Tem teste grátis?",
  "Quanto custa?",
  "Como atender mais alunos sem perder qualidade?",
  "Se o aluno não terminar o treino, conta?",
  "Meus dados e os dos meus alunos estão seguros?",
];

const STATS = [
  { value: "1h20", label: "por semana de volta, com 40 alunos" },
  {
    value: "1",
    label: "atribuição para a turma inteira, em vez de uma mensagem por aluno",
  },
  { value: "200+", label: "alunos de um personal no piloto" },
  {
    value: "82%",
    label: "dos treinos começados terminam registrados, inteiros ou parciais",
  },
];

const NOTES = [
  "Estimativa de exemplo: 2 min por ficha enviada à mão × 40 alunos. Placeholder para aprovação.",
  "No plano Pro. Cada aluno recebe uma cópia congelada da ficha. Placeholder para aprovação.",
  "Piloto IronForge, 1 personal, dez/2026. Texto da nota em aprovação.",
  "Número de exemplo. Substituir por dado real do piloto (n, período) ou remover antes do lançamento. Placeholder para aprovação.",
];

const HERO_SUB =
  "Monte e periodize no painel, atribua de uma vez e acompanhe quem treinou. O aluno vê o treino do dia no app, com vídeo. Troque o botão lá em cima e compare.";

const Flip = ({
  sem,
  com,
  className = "",
}: {
  sem: ReactNode;
  com: ReactNode;
  className?: string;
}) => (
  <div className={`ba ${className}`}>
    <div className="ba-state" data-state="sem">
      {sem}
    </div>
    <div className="ba-state" data-state="com">
      {com}
    </div>
  </div>
);

const Caption = () => (
  <Flip
    className="text-(--muted) text-sm"
    sem={<p>Sem IronForge: a ficha mora na conversa.</p>}
    com={<p>Com IronForge: o aluno abre e vê o treino do dia.</p>}
  />
);

const AntesHeader = () => (
  <header className="relative z-40 h-14 text-fg lg:sticky lg:top-0 lg:h-16">
    <div className="site-header-pill">
      <div className="ba-container flex w-full items-center justify-between gap-4">
        <BrandLink />
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-3 font-bold text-(--muted) text-sm hover:text-fg"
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

const Choice = ({ id, label }: { id: string; label: string }) => (
  <label className="ba-choice">
    <input
      type="radio"
      name="semana"
      id={id}
      defaultChecked={id === "com"}
      className="ba-radio rounded-full"
    />
    {label} <span className="ba-word">IronForge</span>
  </label>
);

const ToggleBar = () => (
  <div className="ba-bar">
    <fieldset className="ba-container ba-fieldset">
      <legend className="ba-legend">Veja sua semana</legend>
      <div className="ba-track">
        <Choice id="sem" label="Sem" />
        <Choice id="com" label="Com" />
      </div>
      <p aria-live="polite" className="sr-only">
        <span className="ba-live-com">Mostrando: com IronForge</span>
        <span className="ba-live-sem">Mostrando: sem IronForge</span>
      </p>
    </fieldset>
  </div>
);

const AntesHero = () => (
  <section aria-labelledby="hero-titulo" className="ba-hero overflow-x-clip">
    <div className="ba-container grid gap-y-3 lg:grid-cols-12 lg:items-center lg:gap-x-10">
      <div className="min-w-0 lg:col-span-6">
        <h1 id="hero-titulo" className="ba-h1 max-w-[16ch] text-fg">
          Mesmos alunos. <span className="text-primary">Outra semana.</span>
        </h1>
        <p className="mt-5 hidden max-w-[52ch] text-(--muted) text-lg lg:block">
          {HERO_SUB}
        </p>
        <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-start">
          <PrimaryCta slot="hero" />
          <PillLink href="#como-funciona" variant="secondary">
            Ver como funciona
          </PillLink>
        </div>
        <div className="mt-6 hidden gap-4 lg:grid">
          <Caption />
          <AvatarStack />
        </div>
      </div>
      <div className="ba-hero-visual lg:col-span-4 lg:col-start-8">
        <div className="hero-crop">
          <div className="ba-hero-phone">
            <IphoneFrame>
              <Flip
                className="h-full"
                sem={<ChatMockup />}
                com={<AppHomeMockup />}
              />
            </IphoneFrame>
          </div>
        </div>
        <div className="ba-stickers" data-state="com">
          <Sticker rotate={-5} className="ba-sticker-today">
            Treino de hoje com vídeo
          </Sticker>
          <Sticker soon rotate={4} className="ba-sticker-soon">
            Registro em um toque · em breve
          </Sticker>
        </div>
        <div className="ba-stickers" data-state="sem">
          <Sticker decorative rotate={6} className="ba-sticker-sem">
            37 não lidas
          </Sticker>
        </div>
      </div>
      <div className="grid gap-4 lg:hidden">
        <p className="text-(--muted) text-base">{HERO_SUB}</p>
        <Caption />
        <AvatarStack />
      </div>
    </div>
  </section>
);

const State = ({
  eyebrow,
  title,
  body,
  visual,
  tag,
}: {
  eyebrow: string;
  title: string;
  body: string;
  visual: ReactNode;
  tag?: string;
}) => (
  <div className="ba-pair">
    <div className="ba-text">
      <p className="font-bold text-(--muted) text-[13px]">{eyebrow}</p>
      <h3 className="mt-2 font-bold text-[clamp(20px,1.2rem+0.4vw,24px)] text-fg">
        {title}
      </h3>
      <p className="mt-3 max-w-[60ch] text-(--muted) text-lg">{body}</p>
      {tag && <p className="ba-tag mt-4">{tag}</p>}
    </div>
    <div className="ba-visual">{visual}</div>
  </div>
);

const Phone = ({ children }: { children: ReactNode }) => (
  <div className="ba-phone">
    <IphoneFrame>{children}</IphoneFrame>
  </div>
);

const Browser = ({ children }: { children: ReactNode }) => (
  <div className="ba-browser">{children}</div>
);

const FlipSection = ({
  id,
  titleId,
  ink,
  accent,
  sem,
  com,
  flipped = false,
  children,
}: {
  id?: string;
  titleId: string;
  ink: string;
  accent: string;
  sem: ReactNode;
  com: ReactNode;
  flipped?: boolean;
  children?: ReactNode;
}) => (
  <section
    id={id}
    aria-labelledby={titleId}
    className={`ba-section overflow-x-clip ${flipped ? "ba-flipped" : ""}`}
  >
    <div className="ba-container">
      <h2 id={titleId} className="ba-h2 max-w-[22ch] text-fg">
        {ink} <span className="text-primary">{accent}</span>
      </h2>
      <Flip className="mt-6 lg:mt-10" sem={sem} com={com} />
      {children}
    </div>
  </section>
);

const Stats = () => (
  <section
    aria-labelledby="numeros-titulo"
    className="ba-section overflow-x-clip"
  >
    <div className="ba-container">
      <div className="ba-bigmark">
        <BigWordmark />
      </div>
      <h2 id="numeros-titulo" className="ba-h2 mt-6 max-w-[22ch] text-fg">
        O que muda, <span className="text-primary">com nota de rodapé.</span>
      </h2>
      <ul className="ba-stats mt-8">
        {STATS.map((stat, index) => {
          const note = index + 1;
          return (
            <li key={stat.value}>
              <p className="ba-number">
                {stat.value}
                <sup>
                  <a
                    href={`#nota-${note}`}
                    id={`ref-${note}`}
                    aria-label={`Nota ${note}`}
                    className="ba-ref"
                  >
                    {note}
                  </a>
                </sup>
              </p>
              <p className="mt-2 text-base text-fg">{stat.label}</p>
            </li>
          );
        })}
      </ul>
      <h3 className="mt-10 font-bold text-fg text-xl">Notas</h3>
      <ol className="ba-notes mt-3">
        {NOTES.map((note, index) => (
          <li key={note} id={`nota-${index + 1}`}>
            <p>
              {index + 1}. {note}{" "}
              <a
                href={`#ref-${index + 1}`}
                aria-label="Voltar ao número"
                className="ba-ref"
              >
                ↩
              </a>
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Price = () => (
  <section id="precos" aria-labelledby="preco-titulo" className="ba-section">
    <div className="ba-container grid gap-10 lg:grid-cols-12 lg:gap-x-10">
      <div className="grid content-start gap-5 lg:col-span-5">
        <h2 id="preco-titulo" className="ba-h2 text-fg">
          Quanto custa <span className="text-primary">e outras dúvidas</span>
        </h2>
        <p className="max-w-[60ch] text-fg text-lg tabular-nums">
          Grátis até 2 alunos · Essencial R$ 39,90/mês · Pro R$ 49,90/mês com
          turma inteira. Anual: pague 10, use 12. O aluno não paga nada.
        </p>
        <PrimaryCta slot="price" />
      </div>
      <div id="perguntas" className="lg:col-span-6 lg:col-start-7">
        <div className="border-line border-t">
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
    </div>
  </section>
);

const Form = () => (
  <section
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
    className="ba-section"
  >
    <div className="ba-container">
      <div className="ba-form-card">
        <h2 id="acesso-titulo" className="ba-h2">
          Fique com o “com”. <span>30 dias para comparar.</span>
        </h2>
        <p className="mt-3 mb-6 text-lg">
          Deixe nome e e-mail. Avisamos quando seu acesso abrir. Preço travado
          para quem entra agora.
        </p>
        <div data-slot="lead-form">
          <LeadForm steps />
        </div>
      </div>
    </div>
  </section>
);

const AntesFooter = () => (
  <footer className="border-line border-t">
    <div className="ba-container flex flex-col gap-4 py-10 md:flex-row md:flex-wrap md:items-center md:justify-between">
      <p className="font-bold text-fg text-lg">IronForge</p>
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
      <p className="w-full text-(--muted) text-xs">
        Página de teste para aprovação: fotos, avaliações, depoimentos e alguns
        números são exemplos.
      </p>
    </div>
  </footer>
);

export const AntesPage = () => (
  <div id="topo" data-theme="modelo-5" className={`${nunitoFont} bg-base`}>
    <SkipLink />
    <AntesHeader />
    <main id="conteudo">
      <ToggleBar />
      <AntesHero />
      <FlipSection
        id="como-funciona"
        titleId="ficha-titulo"
        ink="A ficha da semana"
        accent="para todos os alunos."
        sem={
          <State
            eyebrow="Sem IronForge"
            title="Uma aba por aluno."
            body="Você copia a planilha, ajusta e manda um arquivo para cada um. Com 40 alunos, são 40 envios."
            visual={
              <Browser>
                <SheetMockup />
              </Browser>
            }
          />
        }
        com={
          <State
            eyebrow="Com IronForge"
            title="Uma atribuição só."
            body="Monte a ficha com periodização por blocos e atribua para vários alunos de uma vez, ou para a turma inteira no plano Pro. Cada aluno recebe uma cópia congelada."
            visual={
              <Browser>
                <AssignMockup />
              </Browser>
            }
          />
        }
      />
      <FlipSection
        titleId="aluno-titulo"
        ink="O aluno que sumiu"
        accent="sem ninguém perceber."
        flipped
        sem={
          <State
            eyebrow="Sem IronForge"
            title="Você descobre três semanas depois."
            body="Na conversa, quem não responde desce na lista. Ninguém avisa que o aluno parou."
            visual={
              <Phone>
                <ChatMockup list />
              </Phone>
            }
          />
        }
        com={
          <State
            eyebrow="Com IronForge"
            title="Você vê quem treinou."
            body="O painel mostra o último treino de cada aluno, inclusive o feito pela metade."
            tag="Radar de retenção · em breve"
            visual={
              <Browser>
                <StudentsMockup />
              </Browser>
            }
          />
        }
      />
      <FlipSection
        titleId="constancia-titulo"
        ink="Treino pela metade"
        accent="ainda é treino."
        sem={
          <State
            eyebrow="Sem IronForge"
            title="Fez metade? Não conta."
            body="No PDF não existe treino parcial. O aluno acha que falhou e a constância some."
            visual={
              <Phone>
                <FileMockup />
              </Phone>
            }
          />
        }
        com={
          <State
            eyebrow="Com IronForge"
            title="Parcial conta na frequência."
            body="O aluno encerra o treino quando precisar. Ele entra no histórico e no mapa de frequência."
            visual={
              <Phone>
                <ProgressMockup />
              </Phone>
            }
          />
        }
      >
        <div className="mt-10">
          <PrimaryCta slot="constancia" />
        </div>
      </FlipSection>
      <Stats />
      <Price />
      <Form />
      <ManifestoStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <AntesFooter />
  </div>
);
