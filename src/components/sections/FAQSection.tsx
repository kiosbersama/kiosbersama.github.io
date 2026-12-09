import { faqItems } from '../../data/faq'
import { Accordion } from '../ui/Accordion'
import { SectionHeading } from '../ui/SectionHeading'

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Pertanyaan yang sering diajukan" />
        <div className="mt-10">
          <Accordion items={faqItems.map((f) => ({ id: f.id, title: f.question, content: f.answer }))} />
        </div>
      </div>
    </section>
  )
}
