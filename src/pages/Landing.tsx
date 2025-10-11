import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Briefcase, BookOpen, Users } from "lucide-react";
import { HeroBadge } from "@/components/landing/HeroBadge";
import { HeroActions } from "@/components/landing/HeroActions";
import { StatCard } from "@/components/landing/StatCard";

const Landing = () => {
  const navigate = useNavigate();

  const stats = [
    { 
      value: "50K+", 
      label: "Active Jobs", 
      icon: Briefcase,
      ariaLabel: "Over 50,000 active job opportunities"
    },
    { 
      value: "200+", 
      label: "Courses", 
      icon: BookOpen,
      ariaLabel: "Over 200 skill-building courses"
    },
    { 
      value: "100K+", 
      label: "Workers", 
      icon: Users,
      ariaLabel: "Over 100,000 registered workers"
    },
  ];

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-background via-background to-background/95">
      {/* Animated background gradients with better contrast */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-primary/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-accent/15 rounded-full blur-3xl animate-pulse [animation-delay:1000ms]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 md:w-[600px] md:h-[600px] bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse [animation-delay:2000ms]" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <article className="text-center space-y-8 md:space-y-12 max-w-5xl mx-auto">
          {/* Hero badge */}
          <HeroBadge />

          {/* Main heading with semantic HTML */}
          <header className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold gradient-text leading-tight px-4"
            >
              Empower Your Blue Collar Career
            </motion.h1>

            {/* Site mission text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-4"
              style={{ textShadow: '0 0 20px rgba(0,0,0,0.1)' }}
            >
              Connect with opportunities, learn new skills, and grow your career with AI-powered guidance, expert mentors, and a thriving community of professionals.
            </motion.p>
          </header>

          {/* CTA buttons with better mobile layout */}
          <HeroActions
            onGetStarted={() => navigate("/signup")}
            onScheduleMentor={() => navigate("/schedule")}
          />

          {/* Stats section with semantic structure and improved spacing */}
          <section 
            className="pt-12 md:pt-20"
            aria-label="Platform statistics"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-foreground/90"
            >
              Join Our Growing Community
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <StatCard
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  icon={stat.icon}
                  index={index}
                />
              ))}
            </div>
          </section>

          {/* Additional mission text and features preview */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="pt-12 md:pt-16 space-y-6"
            aria-label="Platform features"
          >
            <div className="glass-panel p-6 md:p-10 rounded-3xl neon-glow border border-primary/20 max-w-3xl mx-auto">
              <h3 className="text-xl md:text-2xl font-bold mb-4 gradient-text">
                Everything You Need to Succeed
              </h3>
              <ul className="text-left space-y-3 text-base md:text-lg text-foreground/80">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1" aria-hidden="true">✓</span>
                  <span><strong className="text-primary">AI Career Advisor:</strong> Get personalized guidance 24/7</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1" aria-hidden="true">✓</span>
                  <span><strong className="text-primary">Micro Courses:</strong> Learn practical skills at your own pace</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1" aria-hidden="true">✓</span>
                  <span><strong className="text-primary">Expert Mentors:</strong> Connect with industry professionals</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1" aria-hidden="true">✓</span>
                  <span><strong className="text-primary">Job Board:</strong> Discover opportunities that match your skills</span>
                </li>
              </ul>
            </div>
          </motion.section>
        </article>
      </div>
    </main>
  );
};

export default Landing;
