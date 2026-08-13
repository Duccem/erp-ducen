import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LANDING_FAQS } from "./config";
import { SectionHeading } from "./section-heading";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-16 border-b border-foreground/10">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 py-20 md:grid-cols-[1fr_1.4fr] md:px-10 md:py-24">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions we get before the first invoice"
          description="If yours is not here, write to us — a person answers."
        />

        <Accordion className="border-t border-foreground/10">
          {LANDING_FAQS.map((faq) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
              className="border-b border-foreground/10"
            >
              <AccordionTrigger className="py-5 text-base tracking-tight">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pr-8 text-sm leading-relaxed text-foreground/60">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
