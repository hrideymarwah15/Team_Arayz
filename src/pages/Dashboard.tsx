import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { useNavigate } from "react-router-dom";
import { 
  BookOpen, 
  MessageSquare, 
  Users, 
  Video,
  Briefcase,
  TrendingUp,
  Award,
  Calendar
} from "lucide-react";

const Dashboard = () => {
  const { user } = useFirebaseAuth();
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "AI Chatbot",
      description: "Get instant answers and guidance",
      icon: MessageSquare,
      color: "from-blue-500 to-cyan-500",
      path: "/chat"
    },
    {
      title: "Micro Courses",
      description: "Learn new skills at your pace",
      icon: BookOpen,
      color: "from-purple-500 to-pink-500",
      path: "/courses"
    },
    {
      title: "Find Mentors",
      description: "Connect with industry experts",
      icon: Users,
      color: "from-orange-500 to-amber-500",
      path: "/schedule"
    },
    {
      title: "Video Sessions",
      description: "Join live mentorship calls",
      icon: Video,
      color: "from-green-500 to-emerald-500",
      path: "/video-session"
    },
    {
      title: "Job Board",
      description: "Explore opportunities",
      icon: Briefcase,
      color: "from-indigo-500 to-blue-500",
      path: "/jobs"
    },
    {
      title: "Community",
      description: "Connect with peers",
      icon: Award,
      color: "from-pink-500 to-rose-500",
      path: "/community"
    }
  ];

  const stats = [
    { label: "Courses Completed", value: "0", icon: BookOpen },
    { label: "Mentor Sessions", value: "0", icon: Calendar },
    { label: "Chat Messages", value: "0", icon: MessageSquare },
    { label: "Skill Progress", value: "0%", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-2">
            Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}!
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg">
            Your learning journey continues here
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="glass-panel neon-glow-hover">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                  <span className="text-xl sm:text-2xl font-bold gradient-text">{stat.value}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <Card 
                  className="glass-panel neon-glow-hover cursor-pointer h-full hover:scale-105 transition-transform active:scale-95"
                  onClick={() => navigate(action.path)}
                >
                  <CardHeader className="p-4 sm:p-6">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 sm:mb-4 neon-glow`}>
                      <action.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg sm:text-xl">{action.title}</CardTitle>
                    <CardDescription className="text-sm sm:text-base">
                      {action.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-0">
                    <Button 
                      variant="ghost" 
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(action.path);
                      }}
                    >
                      Get Started →
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">Continue Learning</h2>
          <Card className="glass-panel neon-glow">
            <CardContent className="p-8 text-center">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No recent activity</h3>
              <p className="text-muted-foreground mb-6">
                Start your learning journey by exploring courses or chatting with our AI assistant
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => navigate("/courses")}
                  className="bg-gradient-to-r from-primary to-accent neon-glow-hover"
                >
                  Browse Courses
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => navigate("/chat")}
                  className="glass-panel border-primary/30 neon-glow-hover"
                >
                  Start Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
