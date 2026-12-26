"use client";

import { useEffect, useRef, useState } from "react";

import { Bust } from "@/components/ui/Bust";
import { QuoteLink } from "@/components/ui/QuoteLink";
import type { faqContent } from "@/config/content/faq";
import { REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";

type FaqDesktopProps = { content: typeof faqContent; arrow: string };

type Bubble = {
  id: number;
  by?: keyof typeof faqContent.people;
  text: string;
  mine?: boolean;
};

/**
 * Questions fréquentes on computer: you ask on the left, Adrien or Ralph answer
 * on the right, as in a chat (pages-ordi.js). The search of the design stays
 * hidden (clarifications.md, FI 2nd session Q2).
 */
export function FaqDesktop({ content, arrow }: FaqDesktopProps) {
  const [current, setCurrent] = useState<number | null>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [typing, setTyping] = useState(false);
  const queue = useRef<Promise<void>>(Promise.resolve());
  const ids = useRef(0);
  const threadRef = useRef<HTMLDivElement>(null);

  const wait = (ms: number) =>
    new Promise<void>((resolve) =>
      window.setTimeout(
        resolve,
        window.matchMedia(REDUCED_MOTION_QUERY).matches ? 0 : ms,
      ),
    );
  const add = (bubble: Omit<Bubble, "id">) =>
    setBubbles((list) => [...list, { ...bubble, id: ++ids.current }]);
  const answer = (by: Bubble["by"], text: string, ms: number) => {
    queue.current = queue.current.then(async () => {
      setTyping(true);
      await wait(ms);
      setTyping(false);
      add({ by, text });
      await wait(250);
    });
  };

  // The greeting is queued once only, even when React runs the effect twice (Strict Mode, dev).
  const greeted = useRef(false);
  useEffect(() => {
    if (greeted.current) return;
    greeted.current = true;
    answer(content.chat.greeting.by, content.chat.greeting.text, 900);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- greeting once, at arrival
  }, []);

  useEffect(() => {
    const thread = threadRef.current;
    if (thread) thread.scrollTop = thread.scrollHeight;
  }, [bubbles, typing]);

  const ask = (index: number) => {
    const q = content.questions[index];
    if (!q) return;
    setCurrent(index);
    queue.current = queue.current.then(() => {
      add({ text: q.question, mine: true });
      return wait(350);
    });
    answer(q.by, q.answer, 650 + Math.min(900, q.answer.length * 4));
  };

  return (
    <div
      className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-x-(--spacing-hero-gap) pr-6 pb-6 pl-page desk:grid" // integration-allow: two columns of the design (1fr / 1.05fr)
    >
      <div className="pt-14 pb-10">
        <h1 className="m-0 text-fs-page-title font-semibold">
          {content.faqTitle.start}{" "}
          <em className="block font-semibold text-green-deep not-italic">
            {content.faqTitle.end}
          </em>
        </h1>
        <ul className="mt-10 list-none p-0">
          {content.questions.map((q, index) => (
            <li key={q.question}>
              <button
                type="button"
                aria-current={current === index ? "true" : undefined}
                onClick={() => ask(index)}
                className={cn(
                  "group relative isolate flex w-full cursor-pointer items-center gap-4 border-0 border-b border-ink/16 bg-transparent py-4.25 pr-10 pl-0 text-left text-fs-question font-semibold text-inherit before:absolute before:-inset-x-(--spacing-fill-formula) before:inset-y-0 before:-z-1 before:origin-left before:bg-green before:transition-transform before:duration-450 before:ease-in-out-sharp",
                  current === index
                    ? "before:scale-x-100"
                    : "before:scale-x-0 hover:before:scale-x-(--fill-hint)",
                )}
              >
                <span className="block">{q.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-1 transition-transform duration-300 ease-spring group-hover:translate-x-1.25",
                    current === index ? "text-night" : "text-green-deep",
                  )}
                >
                  {arrow}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <aside className="relative">
        <div className="fq-panneau" data-surface="dark">
          <div className="fq-entete">
            <div className="fq-bustes" aria-hidden="true">
              <div className="qui">
                <Bust who="a" />
              </div>
              <div className="qui">
                <Bust who="r" />
              </div>
            </div>
            <div>
              <p>{content.chat.team}</p>
              <small>
                <i />
                {content.chat.status}
              </small>
            </div>
          </div>
          <div ref={threadRef} className="fq-fil" aria-live="polite">
            {bubbles.map((b) => (
              <div key={b.id} className={cn("bu", b.mine && "moi")}>
                {b.by && <b>{content.people[b.by]}</b>}
                {b.text}
              </div>
            ))}
            {typing && (
              <div className="bu ecrit" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
          <p className="fq-pied">
            {content.chat.footer}{" "}
            <QuoteLink location="faq" href={content.chat.write.href}>
              {content.chat.write.label}
            </QuoteLink>
          </p>
        </div>
      </aside>
    </div>
  );
}
