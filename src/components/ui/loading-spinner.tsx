import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  label?: string;
}

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-8 w-8",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
};

export const LoadingSpinner = ({ 
  size = "md", 
  className,
  label = "Loading..."
}: LoadingSpinnerProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3" role="status" aria-live="polite">
      <Loader2 
        className={cn(
          "animate-spin text-primary",
          sizeClasses[size],
          className
        )} 
        aria-hidden="true"
      />
      {label && (
        <p className="text-sm text-muted-foreground">{label}</p>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );
};

export const LoadingPage = ({ label = "Loading..." }: { label?: string }) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="lg" label={label} />
    </div>
  );
};

export const LoadingOverlay = ({ label = "Loading..." }: { label?: string }) => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="glass-panel p-8 rounded-3xl neon-glow">
        <LoadingSpinner size="lg" label={label} />
      </div>
    </div>
  );
};
