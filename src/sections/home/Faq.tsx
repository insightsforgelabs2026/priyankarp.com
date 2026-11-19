import { Reveal } from '@/components/Reveal'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

/**
 * 07 — FAQ. The five strongest objection-handling questions, answered from
 * the real practice FAQ data (src/data/faq.ts, src/pages/ServicesPage.tsx).
 */
const faqs = [
  {
    q: 'Who will actually work on my project?',
    a: 'I do, personally, from the first conversation to the final deliverable. That’s the point of working with one senior designer: senior attention on the whole engagement, the pitch included.',
  },
  {
    q: 'How much does a project cost?',
    a: 'It depends on scope: a focused audit and a full product redesign are very different things. Every quote is built from a written scope, agreed before work begins. The lowest-risk way in is the fixed-scope two-week UX diagnostic: a defined timeline, a defined deliverable, a defined price.',
  },
  {
    q: 'How long does it take?',
    a: 'A focused audit runs in weeks; a brand identity or website typically takes 4 to 8 weeks; product design engagements scale with the product. Timelines are agreed in the scope, and progress is visible weekly, not saved for a big reveal.',
  },
  {
    q: 'Where should we start?',
    a: 'Usually with the two-week UX diagnostic. It finds what is actually wrong before anyone spends money fixing it, and the roadmap stands on its own whether or not we work together afterwards.',
  },
  {
    q: 'Can you work alongside our engineering team, and remotely?',
    a: 'Yes. I am based in India and work with teams worldwide. Deliverables are developer-ready screens and flows, and I collaborate directly with product and engineering throughout, so decisions account for what things cost to build.',
  },
  {
    q: 'What happens after I send an enquiry?',
    a: 'I read it and reply personally. You get an honest read on whether I am the right fit, and if it fits, a written scope with deliverables, timeline and commercials before anything starts.',
  },
  {
    q: 'What do you need from us?',
    a: 'Access to the product (a demo account is enough), a short call to agree the workflows in scope, and one stakeholder available for the walkthrough at the end.',
  },
]

export default function Faq() {
  return (
    <section className="border-t border-[var(--border)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="home-faq-heading">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <h2 id="home-faq-heading" className="t-sec text-[var(--ink)]">
              Questions, answered
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal>
            <Accordion type="single" collapsible className="border-t">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="py-6 text-left hover:no-underline">
                    <span className="pr-6 text-lg font-semibold tracking-[-0.01em]">{f.q}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="max-w-2xl pb-3 text-base text-[var(--text-secondary)]">{f.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
