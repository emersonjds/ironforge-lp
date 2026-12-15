import type { CSSProperties } from "react";

export const WordsReveal = ({
  text,
  outlineLast = false,
}: {
  text: string;
  outlineLast?: boolean;
}) => {
  const words = text.split(" ");
  return (
    <span className="words-reveal block">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const isLast = index === words.length - 1;
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: a sentence may repeat a word and never reorders
            <span key={index}>
              <span className="-mt-[0.25em] inline-block overflow-hidden pt-[0.25em] pb-[0.12em] align-bottom">
                <span
                  className={`word inline-block origin-bottom-left ${outlineLast && isLast ? "text-outline" : ""}`}
                  style={{ "--word-index": index } as CSSProperties}
                >
                  {word}
                </span>
              </span>
              {isLast ? null : " "}
            </span>
          );
        })}
      </span>
    </span>
  );
};
