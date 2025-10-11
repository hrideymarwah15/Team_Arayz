import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Award, BookOpen } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Electrical Safety Basics",
    duration: "2 hours",
    lessons: 12,
    level: "Beginner",
    thumbnail: "electrical",
  },
  {
    id: 2,
    title: "Advanced Plumbing Techniques",
    duration: "3 hours",
    lessons: 18,
    level: "Advanced",
    thumbnail: "plumbing",
  },
  {
    id: 3,
    title: "Carpentry Fundamentals",
    duration: "4 hours",
    lessons: 24,
    level: "Intermediate",
    thumbnail: "carpentry",
  },
];

const Courses = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Learn & Grow</h1>
          <p className="text-muted-foreground">Master new skills with expert-led courses</p>
        </motion.div>

        {/* Course cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-2xl overflow-hidden neon-glow-hover group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-background/80 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <Badge className="absolute top-4 right-4 bg-primary/80 backdrop-blur">
                  {course.level}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:gradient-text transition-all">
                  {course.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    {course.lessons} lessons
                  </div>
                </div>

                <Button className="w-full neon-glow-hover bg-gradient-to-r from-primary to-accent">
                  <Award className="mr-2 h-4 w-4" />
                  Start Learning
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
