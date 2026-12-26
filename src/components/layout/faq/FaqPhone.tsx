"use client";

import { LightAccordion } from "@/components/ui/LightAccordion";
import type { faqContent } from "@/config/content/faq";

type FaqPhoneProps = { content: typeof faqContent };

/** Questions fréquentes on phone: the answer arrives as a bubble under the question (finitions-tel-v3.css). */
export function FaqPhone({ content }: FaqPhoneProps) {
  return (
    <section className="px-4.5 pt-11 pb-12 desk:hidden">
      <h1 className="text-fs-phone-title tracking-title m-0 font-bold">
        {content.faqTitle.start} <em className="text-green-deep block font-bold not-italic">{content.faqTitle.end}</em>
      </h1>
      <LightAccordion
        items={content.questions.map((q, index) => ({
          id: String(index),
          head: <span className="text-fs-question-phone block font-semibold">{q.question}</span>,
          body: (
            <div className="fq-bu">
              <span className="tape" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <p className="bu">
                <b>{content.people[q.by]}</b>
                {q.answer}
              </p>
            </div>
          ),
        }))}
      />
    </section>
  );
}
