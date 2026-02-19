import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "What image formats are supported?", a: "SnapCut AI supports JPG, PNG, and WEBP formats. The output is always a transparent PNG file." },
  { q: "How fast is the processing?", a: "Most images are processed in under 5 seconds. Complex images with detailed edges may take slightly longer." },
  { q: "Is there a free plan?", a: "Yes! Our Free plan lets you process up to 3 images per day at standard quality with no credit card required." },
  { q: "Do you store my images?", a: "No. Images are temporarily processed and automatically deleted after download or a short timeout. We never store your images permanently." },
  { q: "Can I use the API for my own app?", a: "Yes! Our Business plan includes full API access with documentation, webhooks, and dedicated support." },
  { q: "How does the credit system work?", a: "Free users get 3 daily credits. Pro users get 100 daily credits. Business users get unlimited. You can also purchase additional credits as needed." },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 md:py-28" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            id="faq-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold mb-4"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="glass rounded-xl px-6 border-none">
                <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
