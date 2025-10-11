import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const HeroBadge = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="inline-flex items-center gap-2 px-5 py-2.5 glass-panel rounded-full neon-glow border border-primary/30 hover:border-primary/50 transition-colors duration-300"
      role="status"
      aria-label="Featured: Your Career, Supercharged"
    >
      <Sparkles className="h-5 w-5 text-primary animate-pulse" aria-hidden="true" />
      <span className="text-sm md:text-base font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        Your Career, Supercharged
      </span>
    </motion.div>
  );
};
