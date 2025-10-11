import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, MapPin, Briefcase, Clock, Filter, X, Building, Send, Upload } from "lucide-react";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { useToast } from "@/hooks/use-toast";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

const jobs = [
  {
    id: 1,
    title: "Electrician",
    company: "BuildCorp",
    location: "Mumbai",
    salary: "₹25,000 - ₹35,000",
    type: "Full-time",
    posted: "2 days ago",
    category: "Electrical",
  },
  {
    id: 2,
    title: "Plumber",
    company: "HomeFix Services",
    location: "Delhi",
    salary: "₹20,000 - ₹30,000",
    type: "Contract",
    posted: "1 week ago",
    category: "Plumbing",
  },
  {
    id: 3,
    title: "Carpenter",
    company: "Woodworks Ltd",
    location: "Bangalore",
    salary: "₹30,000 - ₹40,000",
    type: "Full-time",
    posted: "3 days ago",
    category: "Carpentry",
  },
  {
    id: 4,
    title: "Welder",
    company: "Steel Industries",
    location: "Pune",
    salary: "₹28,000 - ₹38,000",
    type: "Full-time",
    posted: "5 days ago",
    category: "Welding",
  },
  {
    id: 5,
    title: "HVAC Technician",
    company: "CoolAir Services",
    location: "Chennai",
    salary: "₹22,000 - ₹32,000",
    type: "Part-time",
    posted: "1 day ago",
    category: "HVAC",
  },
  {
    id: 6,
    title: "Construction Worker",
    company: "MegaBuilders",
    location: "Hyderabad",
    salary: "₹18,000 - ₹25,000",
    type: "Contract",
    posted: "4 days ago",
    category: "Construction",
  },
];

const Jobs = () => {
  const { user } = useFirebaseAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<typeof jobs[0] | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applicationData, setApplicationData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    coverLetter: "",
  });

  // Get unique locations and types
  const locations = useMemo(() => {
    const uniqueLocations = [...new Set(jobs.map(j => j.location))];
    return uniqueLocations.sort();
  }, []);

  const jobTypes = useMemo(() => {
    const uniqueTypes = [...new Set(jobs.map(j => j.type))];
    return uniqueTypes.sort();
  }, []);

  // Filter jobs
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === "all" || job.type === typeFilter;
      const matchesLocation = locationFilter === "all" || job.location === locationFilter;
      
      return matchesSearch && matchesType && matchesLocation;
    });
  }, [searchQuery, typeFilter, locationFilter]);

  const clearFilters = () => {
    setSearchQuery("");
    setTypeFilter("all");
    setLocationFilter("all");
  };

  const handleApply = async () => {
    if (!user) {
      toast({
        title: "Error",
        description: "Please login to apply for jobs",
        variant: "destructive",
      });
      return;
    }

    if (!applicationData.name || !applicationData.email || !applicationData.phone) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsApplying(true);
    try {
      await addDoc(collection(db, "job_applications"), {
        userId: user.uid,
        jobId: selectedJob?.id,
        jobTitle: selectedJob?.title,
        company: selectedJob?.company,
        ...applicationData,
        status: "pending",
        appliedAt: Timestamp.now(),
      });

      toast({
        title: "Success!",
        description: `Your application for ${selectedJob?.title} has been submitted successfully!`,
      });

      // Reset form
      setApplicationData({
        name: "",
        email: "",
        phone: "",
        experience: "",
        coverLetter: "",
      });
      setSelectedJob(null);
    } catch (error: any) {
      console.error("Error submitting application:", error);
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsApplying(false);
    }
  };

  const hasActiveFilters = searchQuery || typeFilter !== "all" || locationFilter !== "all";

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">Find Your Next Job</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Browse opportunities matching your skills</p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 space-y-4"
        >
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search jobs, skills, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 h-12 sm:h-14 text-sm sm:text-base glass-panel border-primary/30 neon-glow-hover"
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
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="glass-panel border-primary/30 neon-glow-hover h-12" aria-label="Filter by job type">
                <SelectValue placeholder="All Job Types" />
              </SelectTrigger>
              <SelectContent className="glass-panel border-white/10">
                <SelectItem value="all">All Job Types</SelectItem>
                {jobTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="glass-panel border-primary/30 neon-glow-hover h-12" aria-label="Filter by location">
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent className="glass-panel border-white/10">
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>
                    {location}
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
          Showing {filteredJobs.length} of {jobs.length} jobs
        </motion.p>

        {/* Job cards */}
        {filteredJobs.length > 0 ? (
          <div className="grid gap-4">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
            >
              <Card className="glass-panel neon-glow-hover cursor-pointer group hover:scale-[1.02] transition-transform active:scale-[0.98]">
                <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl font-bold group-hover:gradient-text transition-all">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Building className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm sm:text-base text-muted-foreground">{job.company}</p>
                      </div>
                    </div>
                    <Badge className="bg-primary/20 text-primary border-primary/30 text-xs sm:text-sm whitespace-nowrap">
                      {job.type}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      {job.salary}
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      {job.posted}
                    </div>
                  </div>
                </div>

                <Dialog open={selectedJob?.id === job.id} onOpenChange={(open) => !open && setSelectedJob(null)}>
                  <DialogTrigger asChild>
                    <Button 
                      onClick={() => setSelectedJob(job)}
                      className="w-full sm:w-auto neon-glow-hover bg-gradient-to-r from-primary to-accent h-10 sm:h-11 text-sm sm:text-base"
                    >
                      Apply Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-panel border-white/10 max-w-md max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-xl sm:text-2xl gradient-text">
                        Apply for {job.title}
                      </DialogTitle>
                      <DialogDescription>
                        {job.company} • {job.location}
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Your full name"
                          value={applicationData.name}
                          onChange={(e) => setApplicationData({...applicationData, name: e.target.value})}
                          className="glass-panel border-primary/30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={applicationData.email}
                          onChange={(e) => setApplicationData({...applicationData, email: e.target.value})}
                          className="glass-panel border-primary/30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={applicationData.phone}
                          onChange={(e) => setApplicationData({...applicationData, phone: e.target.value})}
                          className="glass-panel border-primary/30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="experience">Years of Experience</Label>
                        <Input
                          id="experience"
                          placeholder="e.g., 5 years"
                          value={applicationData.experience}
                          onChange={(e) => setApplicationData({...applicationData, experience: e.target.value})}
                          className="glass-panel border-primary/30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                        <Textarea
                          id="coverLetter"
                          placeholder="Tell us why you're a great fit for this role..."
                          value={applicationData.coverLetter}
                          onChange={(e) => setApplicationData({...applicationData, coverLetter: e.target.value})}
                          className="glass-panel border-primary/30 min-h-[100px]"
                        />
                      </div>

                      <Button
                        onClick={handleApply}
                        disabled={isApplying}
                        className="w-full bg-gradient-to-r from-primary to-accent neon-glow-hover h-11"
                      >
                        {isApplying ? "Submitting..." : "Submit Application"}
                        <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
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
              <Briefcase className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">No jobs found</h3>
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

export default Jobs;
