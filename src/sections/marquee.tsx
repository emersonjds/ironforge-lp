const CLAIMS = [
  "Treino montado em minutos",
  "Turmas inteiras de uma vez",
  "Treino parcial também conta",
  "Progresso de verdade",
];

const CLAIM_CLASS =
  "flex shrink-0 items-center gap-6 px-3 before:size-3 before:rotate-45 before:bg-on-primary";

export const Marquee = () => (
  <div className="overflow-hidden bg-base py-12">
    <div className="marquee -mx-[5%] -rotate-2 bg-primary py-5 text-on-primary">
      <div className="marquee-track flex flex-wrap justify-center gap-y-3 font-display text-h3 uppercase">
        <ul className="flex flex-wrap justify-center">
          {CLAIMS.map((claim) => (
            <li key={claim} className={CLAIM_CLASS}>
              {claim}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="marquee-dup">
          {CLAIMS.map((claim) => (
            <span key={claim} className={CLAIM_CLASS}>
              {claim}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);
