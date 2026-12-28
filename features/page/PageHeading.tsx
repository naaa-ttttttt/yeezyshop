import type { ReactNode } from "react";

type Props = { number: string; word: string; title: string; line: string; children?: ReactNode };

export default function PageHeading({ number, word, title, line, children }: Props) {
  return (
    <section className="kr-head relative overflow-hidden px-gutter-md py-section lg:px-page-margin">
      <span aria-hidden className="kr-word">{word}</span>
      <div className="relative mx-auto flex max-w-[1360px] flex-col gap-gutter-md">
        <span className="kr-rise font-mono text-mono-sm uppercase">{number} / {word}</span>
        <h1 className="kr-rise font-display text-5xl font-bold md:text-8xl">{title}</h1>
        <p className="kr-rise max-w-xl text-body-lg text-on-surface-variant">{line}</p>
        {children}
      </div>
    </section>
  );
}
