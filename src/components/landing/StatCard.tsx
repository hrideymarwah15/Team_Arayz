import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  value: string;
  label: string;
  icon: LucideIcon;
  index: number;
}

export const StatCard = ({ value, label, icon: Icon, index }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + index * 0.1 }}
    >
      <Card 
        className="glass-panel neon-glow-hover border-2 border-primary/20 hover:border-primary/40 transition-all duration-300"
        role="article"
        aria-label={`${value} ${label}`}
      >
        <CardContent className="p-6 text-center space-y-3">
          <div className="flex justify-center">
            <div className="p-3 rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
              <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
          </div>
          <div className="text-4xl md:text-5xl font-bold gradient-text" aria-label={value}>
            {value}
          </div>
          <div className="text-base text-muted-foreground font-medium">
            {label}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
