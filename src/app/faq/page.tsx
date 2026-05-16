import React from 'react';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { faqs } from '@/data/faqs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function FAQPage() {
  return (
    <div className="bg-background pt-32 pb-20">
      <div className="container-wide px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Frequently Asked Questions</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Everything you need to know about our candles, shipping, and custom orders.
            </p>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-border/50 mb-16">
            <Accordion className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border-border/50 py-2">
                  <AccordionTrigger className="text-left text-lg font-heading hover:text-primary transition-colors hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-4 pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="bg-primary rounded-[2.5rem] p-10 md:p-12 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-heading mb-4">Still have questions?</h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              We're here to help! Reach out to us directly and we'll get back to you as soon as we can.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-full px-10 h-14 bg-white text-primary hover:bg-white/90 border-none font-bold">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
