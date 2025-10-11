import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const Schedule = () => {
  useEffect(() => {
    // Load Calendly widget script dynamically
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0d0d0f] via-[#111113] to-[#0b0b0d] pt-24 pb-32 md:pb-20 px-4 text-gray-100">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,184,77,0.08),transparent_70%),radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.08),transparent_70%)]"></div>

      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-[#ffb84d] to-[#ff6f61] bg-clip-text text-transparent mb-3">
            Schedule a Session
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            Book a mentorship or strategy session that fits your creative flow ✨
          </p>
        </motion.div>

        {/* Calendly Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="relative rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl border border-white/10 bg-white/[0.03] dark:bg-black/[0.2]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-400 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Mentor Sessions</h2>
              <p className="text-sm text-gray-400">
                Choose a convenient time slot that works for you
              </p>
            </div>
          </div>

          {/* Calendly Widget */}
          <div
            className="calendly-inline-widget rounded-2xl overflow-hidden shadow-inner"
            data-url="https://calendly.com/hrideymarwah2907?hide_gdpr_banner=1&background_color=0e0e10&text_color=ffffff&primary_color=ffb84d"
            style={{ minWidth: "320px", height: "720px" }}
          ></div>

          {/* Component-level extra styles for glow/glass effect */}
          <style>
            {`
              /* Gradient text already handled by Tailwind bg-clip-text + text-transparent */
              
              /* Glow panel extra shadow (if needed) */
              .glass-panel {
                backdrop-filter: blur(18px);
                -webkit-backdrop-filter: blur(18px);
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.06);
                box-shadow: 0 0 25px rgba(255, 184, 77, 0.05), inset 0 0 12px rgba(255,255,255,0.03);
              }

              .calendly-inline-widget {
                border-radius: 18px;
                overflow: hidden;
                box-shadow: 0 8px 40px rgba(255, 184, 77, 0.1);
              }
            `}
          </style>
        </motion.div>
      </div>
    </section>
  );
};

export default Schedule;
