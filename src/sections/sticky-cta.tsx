import { CtaLink } from "@/components/cta-link";

export const StickyCta = () => (
  <div
    data-theme="dark"
    className="sticky-cta sticky flex flex-col bottom-0 z-40 border-forest border-t bg-ink p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
  >
    <CtaLink href="#acesso-antecipado">Garantir acesso antecipado</CtaLink>
  </div>
);
