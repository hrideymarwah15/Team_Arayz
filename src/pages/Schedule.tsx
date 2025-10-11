import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const Schedule = () => {
  useEffect(() => {
    // Load Calendly widget
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Schedule Session</h1>
          <p className="text-muted-foreground">Book a mentorship session that fits your schedule</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-panel rounded-3xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center neon-glow">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Mentor Sessions</h2>
              <p className="text-sm text-muted-foreground">Choose a convenient time slot</p>
            </div>
          </div>

          {/* Calendly widget */}
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/your-calendly-link?hide_gdpr_banner=1&primary_color=6366f1"
            style={{ minWidth: "320px", height: "700px" }}
          />
          
          <p className="text-sm text-muted-foreground mt-4 text-center">
            Replace 'your-calendly-link' with your actual Calendly scheduling link
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Schedule;
