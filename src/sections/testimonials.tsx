import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";
import { TESTIMONIALS } from "@/content/testimonials";

export const Testimonials = () => (
  <SectionWrapper id="depoimentos" aria-labelledby="depoimentos-titulo">
    <SectionHeader
      id="depoimentos-titulo"
      title="Quem treina e ensina com o IronForge"
      lead="Feito junto com um personal parceiro, em uso real desde o início."
    />
    <section
      aria-label="Depoimentos de personais"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be reachable by keyboard
      tabIndex={0}
      className="-mx-5 snap-x snap-mandatory overflow-x-auto px-5 pb-6 md:mx-0 md:overflow-visible md:px-0"
    >
      <ul className="flex gap-4 md:grid md:grid-cols-3 md:gap-6">
        {TESTIMONIALS.map((persona, index) => (
          <li
            key={persona.name}
            className={`w-[84vw] shrink-0 snap-center md:w-auto ${index === 1 ? "md:translate-y-8" : ""}`}
          >
            <Reveal delay={index * 0.08} className="h-full">
              <figure className="flex h-full flex-col gap-6 rounded-[2px] border-2 border-line bg-card p-6">
                <span className="w-fit rounded-[2px] bg-primary px-3 py-1 font-semibold text-on-primary uppercase text-sm">
                  {persona.stat}
                </span>
                <blockquote className="font-semibold text-fg text-xl leading-snug">
                  <p>“{persona.quote}”</p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-display text-lg text-on-primary"
                  >
                    {persona.initials}
                  </span>
                  <span className="text-subtle text-sm">
                    <strong className="block text-base text-fg">
                      {persona.name}
                    </strong>
                    {persona.role}, {persona.city} · {persona.students} alunos
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  </SectionWrapper>
);
