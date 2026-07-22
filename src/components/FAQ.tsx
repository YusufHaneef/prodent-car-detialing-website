import { motion } from 'motion/react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const faqs = [
  {
    question: 'How long does a ceramic coating take to apply?',
    answer: 'The entire process typically takes 2 to 3 days. This includes a thorough wash, complete decontamination, multi-stage paint correction to ensure the surface is flawless, the coating application itself, and the required curing time in our climate-controlled facility.',
  },
  {
    question: 'What is the difference between wax and ceramic coating?',
    answer: 'While traditional carnauba wax provides a warm glow and lasts 1-3 months, ceramic coating forms a semi-permanent chemical bond with your clear coat. It offers superior protection against UV rays, chemicals, and light scratches, and can last from 2 to 5+ years depending on the grade applied.',
  },
  {
    question: 'Do I need paint correction if my car is brand new?',
    answer: 'Yes, surprisingly. Most new vehicles leave the dealership with micro-scratches, swirl marks from improper washing, or rail dust from transportation. We always perform at least a single-stage enhancement polish to ensure the paint is perfectly clear before sealing it with PPF or Ceramic Coating.',
  },
  {
    question: 'How do I maintain my car after it\'s detailed or coated?',
    answer: 'We provide a detailed maintenance guide upon delivery. Generally, we recommend the two-bucket hand wash method using pH-neutral soaps. Avoid automated car washes with brushes at all costs, as they will induce swirl marks and degrade your protective coatings.',
  },
  {
    question: 'Does Paint Protection Film (PPF) affect the paint color?',
    answer: 'No. Our premium PPF is optically clear and actually enhances the gloss of your vehicle. We also offer stealth (matte) PPF which can transform a gloss paint job into a beautiful satin finish while providing the same level of impact protection.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-32 bg-black">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-12 bg-[var(--color-brand)]" />
            <span className="uppercase tracking-[0.2em] text-sm text-[var(--color-brand)] font-semibold">
              Knowledge Base
            </span>
            <div className="h-px w-12 bg-[var(--color-brand)]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            FREQUENTLY ASKED
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="glass-card rounded-2xl overflow-hidden border border-white/5"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between p-6 md:p-8 text-left group">
                    <span className="text-lg md:text-xl font-display font-medium text-white group-hover:text-[var(--color-brand)] transition-colors">
                      {faq.question}
                    </span>
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0 group-data-[state=open]:bg-[var(--color-brand)] group-data-[state=open]:text-white transition-all duration-300">
                      <ChevronDown 
                        className="transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)] group-data-[state=open]:rotate-180" 
                        size={20} 
                      />
                    </div>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="px-6 md:px-8 pb-8 pt-0 text-white/60 font-light leading-relaxed">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>
      </div>
    </section>
  );
}
