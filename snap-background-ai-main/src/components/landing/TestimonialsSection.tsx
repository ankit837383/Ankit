import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Sarah Chen", role: "E-commerce Seller", avatar: "SC", rating: 5, text: "SnapCut AI saves me hours every week. The quality is incredible — my product photos look professional instantly." },
  { name: "Marcus Rivera", role: "Graphic Designer", avatar: "MR", rating: 5, text: "I've tried dozens of tools. SnapCut's edge detection is the best I've seen. Clean cuts every single time." },
  { name: "Priya Patel", role: "Content Creator", avatar: "PP", rating: 5, text: "Super fast and dead simple. I use it daily for my social media content. The free plan is incredibly generous." },
  { name: "James Wilson", role: "Marketing Manager", avatar: "JW", rating: 4, text: "Our team switched to SnapCut for all product imagery. The Business plan API access is a game-changer." },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-28" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold mb-4"
          >
            Loved by <span className="text-gradient">Creators</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Join thousands of happy users.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="w-full sm:w-[calc(50%-12px)] glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star key={si} className={`w-4 h-4 ${si < t.rating ? "fill-accent text-accent" : "text-muted"}`} />
                ))}
              </div>
              <p className="text-sm text-foreground/90 mb-5 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-bold font-display">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
