import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Play, Clock, Award, BookOpen, Search, Filter, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const courses = [
  {
    id: 1,
    title: "Electrical Safety Basics",
    duration: "2 hours",
    lessons: 12,
    level: "Beginner",
    category: "Electrical",
    thumbnail: "electrical",
  },
  {
    id: 2,
    title: "Advanced Plumbing Techniques",
    duration: "3 hours",
    lessons: 18,
    level: "Advanced",
    category: "Plumbing",
    thumbnail: "plumbing",
  },
  {
    id: 3,
    title: "Carpentry Fundamentals",
    duration: "4 hours",
    lessons: 24,
    level: "Intermediate",
    category: "Carpentry",
    thumbnail: "carpentry",
  },
  {
    id: 4,
    title: "Welding Mastery",
    duration: "5 hours",
    lessons: 20,
    level: "Advanced",
    category: "Welding",
    thumbnail: "welding",
  },
  {
    id: 5,
    title: "HVAC Installation Guide",
    duration: "3 hours",
    lessons: 15,
    level: "Intermediate",
    category: "HVAC",
    thumbnail: "hvac",
  },
  {
    id: 6,
    title: "Construction Safety",
    duration: "2 hours",
    lessons: 10,
    level: "Beginner",
    category: "Construction",
    thumbnail: "construction",
  },
];

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(courses.map(c => c.category))];
    return uniqueCategories.sort();
  }, []);

  // Filter courses based on search and filters
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = levelFilter === "all" || course.level === levelFilter;
      const matchesCategory = categoryFilter === "all" || course.category === categoryFilter;
      
      return matchesSearch && matchesLevel && matchesCategory;
    });
  }, [searchQuery, levelFilter, categoryFilter]);

  const clearFilters = () => {
    setSearchQuery("");
    setLevelFilter("all");
    setCategoryFilter("all");
  };

  const hasActiveFilters = searchQuery || levelFilter !== "all" || categoryFilter !== "all";

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">Learn & Grow</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Master new skills with expert-led courses</p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 space-y-4"
        >
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 h-12 glass-panel border-primary/30 neon-glow-hover"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Filter Toggle Button (Mobile) */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full sm:hidden glass-panel border-primary/30"
            aria-label={showFilters ? "Hide filters" : "Show filters"}
          >
            <Filter className="mr-2 h-4 w-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>

          {/* Filters */}
          <div className={`grid sm:grid-cols-3 gap-4 ${showFilters ? 'grid' : 'hidden sm:grid'}`}>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="glass-panel border-primary/30 neon-glow-hover h-12" aria-label="Filter by level">
                <SelectValue placeholder="All Levels" />
              </SelectTrigger>
              <SelectContent className="glass-panel border-white/10">
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="glass-panel border-primary/30 neon-glow-hover h-12" aria-label="Filter by category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent className="glass-panel border-white/10">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button
                variant="outline"
                onClick={clearFilters}
                className="glass-panel border-primary/30 neon-glow-hover h-12"
                aria-label="Clear all filters"
              >
                <X className="mr-2 h-4 w-4" />
                Clear Filters
              </Button>
            )}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm text-muted-foreground mb-4"
        >
          Showing {filteredCourses.length} of {courses.length} courses
        </motion.p>

        {/* Course cards */}
        {filteredCourses.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-panel neon-glow-hover group cursor-pointer overflow-hidden h-full hover:scale-105 transition-transform active:scale-95">
              {/* Thumbnail */}
              <div className="h-40 sm:h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-background/80 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                  </div>
                </div>
                <Badge className="absolute top-3 right-3 bg-primary/80 backdrop-blur text-xs sm:text-sm">
                  {course.level}
                </Badge>
                <Badge className="absolute top-3 left-3 bg-accent/80 backdrop-blur text-xs sm:text-sm">
                  {course.category}
                </Badge>
              </div>

              {/* Content */}
              <CardContent className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold group-hover:gradient-text transition-all line-clamp-2">
                  {course.title}
                </h3>

                <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    {course.lessons} lessons
                  </div>
                </div>

                <Button className="w-full neon-glow-hover bg-gradient-to-r from-primary to-accent h-10 sm:h-11 text-sm sm:text-base">
                  <Award className="mr-2 h-4 w-4" />
                  Start Learning
                </Button>
              </CardContent>
              </Card>
            </motion.div>
          ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="glass-panel rounded-2xl p-8 sm:p-12 max-w-md mx-auto">
              <BookOpen className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">No courses found</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-4">
                Try adjusting your search or filters
              </p>
              {hasActiveFilters && (
                <Button onClick={clearFilters} variant="outline" className="glass-panel">
                  Clear Filters
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Courses;
