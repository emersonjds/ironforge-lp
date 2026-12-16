import { Badge } from "@/components/badge";
import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

export const CARDS = [
  {
    title: "Constância, não completude.",
    text: "Treino parcial conta e pinta o dia no mapa de frequência.",
    status: "live",
  },
  {
    title: "Ficha para muitos alunos.",
    text: "Monte uma vez, atribua em massa.",
    status: "live",
  },
  {
    title: "Dieta junto do treino.",
    text: "No ar para o personal. No app do aluno, em breve.",
    status: "live",
  },
  {
    title: "Carteira do personal.",
    text: "Cobrança recorrente, com bloqueio de acesso por inadimplência opcional.",
    status: "soon",
  },
  {
    title: "Radar de retenção.",
    text: "Quem está sumindo, com mensagem pronta para WhatsApp. Você decide enviar.",
    status: "soon",
  },
  {
    title: "Avaliação completa.",
    text: "Anamnese, PAR-Q e avaliação física em um lugar.",
    status: "soon",
  },
] as const;

export const Differentiators = () => (
  <SectionWrapper id="diferenciais" aria-labelledby="diferenciais-titulo">
    <SectionHeader
      id="diferenciais-titulo"
      title="Leve de usar. Completo onde importa."
      lead="Página curta, poucos toques, nada escondido atrás de plano caro."
    />
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {CARDS.map((card, index) => (
        <li key={card.title}>
          <Reveal delay={(index % 3) * 0.08} className="h-full">
            <article
              className={`spot flex h-full flex-col gap-4 rounded-[2px] border-t-4 border-t-primary bg-card p-6 transition-transform duration-200 ease-out hover:-translate-y-1 ${
                card.status === "soon"
                  ? "border-2 border-primary/60 border-dashed"
                  : "border-2 border-line"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="grid size-14 place-items-center rounded-[2px] bg-primary font-display text-2xl text-on-primary"
                >
                  0{index + 1}
                </span>
                <Badge status={card.status} />
              </div>
              <h3 className="font-display text-fg text-h3 uppercase">
                {card.title}
              </h3>
              <p className="text-subtle leading-relaxed">{card.text}</p>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
    <p className="mt-8 rounded-[2px] border border-line bg-card px-5 py-4 text-subtle text-sm">
      <strong className="text-primary">No forno:</strong> RPE e dor por série,
      troca de máquina ocupada, check-in semanal e rascunho de ficha com IA que
      você revisa.
    </p>
    <div className="mt-10">
      <CtaLink href="#acesso-antecipado">Quero meu acesso antecipado</CtaLink>
    </div>
  </SectionWrapper>
);
