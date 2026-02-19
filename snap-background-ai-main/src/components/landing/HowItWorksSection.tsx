import { Upload, Wand2, Download } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Upload,
    title: "Upload Image",
    description: "Drag & drop or select any JPG, PNG, or WEBP image.",
    color: "primary" as const,
  },
  {
    icon: Wand2,
    title: "AI Removes Background",
    description: "Our AI detects subjects and removes the background in seconds.",
    color: "accent" as const,
  },
  {
    icon: Download,
    title: "Download Result",
    description: "Get your transparent PNG ready for any project.",
    color: "primary" as const,
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28" aria-labelledby="hiw-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            id="hiw-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold mb-4"
          >
            How It <span className="text-gradient">Works</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto"
          >
            Three simple steps to a perfect cutout.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex-1 glass rounded-2xl p-8 text-center relative group hover:border-primary/30 transition-colors"
            >
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                {i + 1}
              </div>
              <div className={`w-14 h-14 mx-auto mb-5 rounded-xl flex items-center justify-center ${step.color === "accent" ? "bg-accent/15 text-accent" : "bg-primary/15 text-primary"}`}>
                <step.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
