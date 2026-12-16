import { CtaLink, DualCta } from "@/components/cta-link";

export const StickyCta = ({ dual = false }: { dual?: boolean }) => (
  <div
    data-theme="dark"
    className={`sticky-cta sticky bottom-0 ${dual ? "grid grid-cols-2 gap-3" : "flex flex-col"} z-40 border-line border-t bg-base p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden`}
  >
    {dual ? (
      <DualCta compact />
    ) : (
      <CtaLink href="#acesso-antecipado">Garantir acesso antecipado</CtaLink>
    )}
  </div>
);
