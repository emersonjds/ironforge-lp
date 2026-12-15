import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";
import { FAQ } from "@/content/faq";

export const Faq = () => (
  <SectionWrapper id="perguntas" aria-labelledby="perguntas-titulo">
    <div className="mx-auto max-w-[760px]">
      <SectionHeader
        id="perguntas-titulo"
        title="Perguntas de quem treina e ensina"
      />
      {FAQ.map((item, index) => (
        <details
          key={item.question}
          name="faq"
          open={index === 0}
          className="faq-item border-brand-100 border-b"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-forest text-xl">
            {item.question}
            <span aria-hidden="true" className="faq-plus" />
          </summary>
          <p className="pb-6 text-gray-700 leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  </SectionWrapper>
);
