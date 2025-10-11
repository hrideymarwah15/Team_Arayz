import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { User, Mail, Phone, MapPin, Briefcase } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Your Profile</h1>
          <p className="text-muted-foreground">Update your information</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-8 rounded-3xl neon-glow space-y-6"
        >
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent neon-glow flex items-center justify-center">
                <User className="h-12 w-12" />
              </div>
              <Button
                size="sm"
                className="absolute bottom-0 right-0 rounded-full neon-glow-hover"
              >
                Edit
              </Button>
            </div>
          </div>

          {/* Form fields */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-lg flex items-center gap-2">
                <User className="h-4 w-4" />
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="Enter your name"
                className="glass-panel border-primary/30 neon-glow-hover h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-lg flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                className="glass-panel border-primary/30 neon-glow-hover h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-lg flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                className="glass-panel border-primary/30 neon-glow-hover h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-lg flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Location
              </Label>
              <Input
                id="location"
                placeholder="City, State"
                className="glass-panel border-primary/30 neon-glow-hover h-12"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="skills" className="text-lg flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Skills
              </Label>
              <Input
                id="skills"
                placeholder="e.g., Electrical, Plumbing, Carpentry"
                className="glass-panel border-primary/30 neon-glow-hover h-12"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="bio" className="text-lg">
                About You
              </Label>
              <Textarea
                id="bio"
                placeholder="Tell us about your experience..."
                className="glass-panel border-primary/30 neon-glow-hover min-h-32"
              />
            </div>
          </div>

          <Button className="w-full h-14 text-lg bg-gradient-to-r from-primary to-accent neon-glow-hover">
            Save Profile
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
