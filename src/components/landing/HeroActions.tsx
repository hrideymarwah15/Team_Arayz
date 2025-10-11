import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

interface HeroActionsProps {
  onGetStarted: () => void;
  onScheduleMentor: () => void;
}

export const HeroActions = ({ onGetStarted, onScheduleMentor }: HeroActionsProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
      role="group"
      aria-label="Call to action buttons"
    >
      <Button
        size="lg"
        onClick={onGetStarted}
        className="text-lg px-8 py-6 md:px-10 md:py-7 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%] animate-gradient neon-glow-hover group hover:scale-105 transition-all duration-300 shadow-2xl"
        aria-label="Get started with SkillConnect - Sign up now"
      >
        Get Started Now
        <ArrowRight 
          className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" 
          aria-hidden="true" 
        />
      </Button>
      
      <Button
        size="lg"
        variant="outline"
        onClick={onScheduleMentor}
        className="text-lg px-8 py-6 md:px-10 md:py-7 glass-panel border-2 border-primary/50 hover:border-primary neon-glow-hover hover:scale-105 transition-all duration-300"
        aria-label="Schedule a session with a mentor"
      >
        <Calendar className="mr-2 h-5 w-5" aria-hidden="true" />
        Schedule Mentor
      </Button>
    </motion.div>
  );
};
