import { CtaLink } from "@/components/cta-link";

export const StickyCta = () => (
  <div
    data-theme="dark"
    className="sticky-cta sticky bottom-0 flex flex-col z-40 border-line border-t bg-base p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
  >
    <CtaLink href="#acesso-antecipado">Garantir acesso antecipado</CtaLink>
  </div>
);
