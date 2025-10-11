import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Briefcase, Clock, Filter } from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Electrician",
    company: "BuildCorp",
    location: "Mumbai",
    salary: "₹25,000 - ₹35,000",
    type: "Full-time",
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Plumber",
    company: "HomeFix Services",
    location: "Delhi",
    salary: "₹20,000 - ₹30,000",
    type: "Contract",
    posted: "1 week ago",
  },
  {
    id: 3,
    title: "Carpenter",
    company: "Woodworks Ltd",
    location: "Bangalore",
    salary: "₹30,000 - ₹40,000",
    type: "Full-time",
    posted: "3 days ago",
  },
];

const Jobs = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Find Your Next Job</h1>
          <p className="text-muted-foreground">Browse opportunities matching your skills</p>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search jobs, skills, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg glass-panel border-primary/30 neon-glow-hover"
            />
            <Button className="absolute right-2 top-1/2 -translate-y-1/2 neon-glow-hover">
              <Filter className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>

        {/* Job cards */}
        <div className="grid gap-4">
          {jobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="glass-panel p-6 rounded-2xl neon-glow-hover cursor-pointer group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold group-hover:gradient-text transition-all">
                        {job.title}
                      </h3>
                      <p className="text-muted-foreground">{job.company}</p>
                    </div>
                    <Badge className="bg-primary/20 text-primary border-primary/30">
                      {job.type}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      {job.salary}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {job.posted}
                    </div>
                  </div>
                </div>

                <Button className="md:w-auto neon-glow-hover bg-gradient-to-r from-primary to-accent">
                  Apply Now
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
