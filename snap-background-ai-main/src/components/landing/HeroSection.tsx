import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-32" aria-labelledby="hero-heading">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full glass text-sm font-medium text-muted-foreground"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            AI-Powered Background Removal
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6"
          >
            Remove Backgrounds{" "}
            <span className="text-gradient">Instantly</span>{" "}
            with AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
          >
            Upload any image and get a clean, transparent PNG in under 5 seconds.
            Perfect for e-commerce, design, and social media.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link to="/signup">
              <Button size="lg" className="glow-primary text-base px-8 py-6 font-semibold">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="outline" size="lg" className="text-base px-8 py-6">
                See How It Works
              </Button>
            </a>
          </motion.div>

          {/* Before/After Demo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 w-full max-w-3xl"
          >
            <div className="glass rounded-2xl p-4 md:p-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <div className="flex-1 w-full rounded-xl bg-muted/50 aspect-[4/3] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted/30" />
                  <div className="relative z-10 text-center p-4">
                    <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-3xl">🖼️</span>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">Original</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <ArrowRight className="w-6 h-6 text-primary rotate-90 sm:rotate-0" />
                </div>
                <div className="flex-1 w-full rounded-xl aspect-[4/3] flex items-center justify-center relative overflow-hidden" style={{ backgroundImage: "repeating-conic-gradient(hsl(var(--muted)) 0% 25%, transparent 0% 50%)", backgroundSize: "20px 20px" }}>
                  <div className="relative z-10 text-center p-4">
                    <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-3xl">✨</span>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">Background Removed</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
