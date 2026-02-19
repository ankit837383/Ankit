import { Zap, Image, Layers, FileType, Palette, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Zap, title: "Instant Processing", description: "Results in under 5 seconds with our optimized AI pipeline." },
  { icon: Image, title: "Transparent PNG", description: "Clean transparent backgrounds ready for any use case." },
  { icon: SlidersHorizontal, title: "Edge Smoothing", description: "Advanced edge detection for pixel-perfect cutouts." },
  { icon: FileType, title: "Multi-Format", description: "Upload JPG, PNG, or WEBP — we handle them all." },
  { icon: Palette, title: "Color Replace", description: "Swap backgrounds with solid colors instantly." },
  { icon: Layers, title: "Batch Ready", description: "Process multiple images with our Pro and Business plans." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-muted/30" aria-labelledby="features-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            id="features-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold mb-4"
          >
            Powerful <span className="text-gradient">Features</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto"
          >
            Everything you need for professional background removal.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] glass rounded-2xl p-6 hover:border-primary/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-base font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
