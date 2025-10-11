import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, Phone, MapPin, Briefcase, Upload, ArrowRight, Loader2 } from "lucide-react";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface ProfileSetupData {
  name: string;
  phone: string;
  location: string;
  skills: string;
  bio: string;
  avatar?: string;
}

const ProfileSetup = () => {
  const { user } = useFirebaseAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [profileData, setProfileData] = useState<ProfileSetupData>({
    name: "",
    phone: "",
    location: "",
    skills: "",
    bio: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setProfileData(prev => ({ ...prev, [id]: value }));
  };

  const handleComplete = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    // Validate required fields
    if (!profileData.name || !profileData.location || !profileData.skills) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    try {
      const docRef = doc(db, "profiles", user.uid);
      await setDoc(docRef, {
        ...profileData,
        email: user.email,
        isSetupComplete: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }, { merge: true });

      toast({
        title: "Profile Created!",
        description: "Welcome to SkillConnect. Redirecting to dashboard...",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error: any) {
      console.error("Error saving profile:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to create profile",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const nextStep = () => {
    if (currentStep === 1 && !profileData.name) {
      toast({
        title: "Name Required",
        description: "Please enter your name to continue",
        variant: "destructive",
      });
      return;
    }
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const getUserInitials = () => {
    if (profileData.name) {
      return profileData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return user?.email?.charAt(0).toUpperCase() || "U";
  };

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4 bg-gradient-to-b from-background via-background/95 to-background">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Complete Your Profile</h1>
          <p className="text-muted-foreground text-lg">
            Let's set up your profile to get you started
          </p>
          
          {/* Progress Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-2 w-16 rounded-full transition-all ${
                  step <= currentStep ? 'bg-primary' : 'bg-primary/20'
                }`}
                aria-label={`Step ${step} ${step <= currentStep ? 'completed' : 'incomplete'}`}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="glass-panel neon-glow border-primary/20">
            <CardHeader>
              <CardTitle>
                {currentStep === 1 && "Basic Information"}
                {currentStep === 2 && "Professional Details"}
                {currentStep === 3 && "About You"}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && "Tell us your name and contact information"}
                {currentStep === 2 && "Share your location and skills"}
                {currentStep === 3 && "Add a bio and complete your profile"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  {/* Avatar Upload */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <Avatar className="h-24 w-24 border-4 border-primary/20">
                        <AvatarImage src={profileData.avatar} />
                        <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <Button
                        size="sm"
                        className="absolute bottom-0 right-0 rounded-full h-8 w-8 p-0"
                        aria-label="Upload profile picture"
                      >
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-lg flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={profileData.name}
                      onChange={handleInputChange}
                      className="glass-panel border-primary/30 neon-glow-hover h-12 text-lg"
                      required
                      aria-required="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-lg flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      className="glass-panel border-primary/30 neon-glow-hover h-12 text-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-lg flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </Label>
                    <Input
                      value={user?.email || ""}
                      disabled
                      className="glass-panel border-primary/30 h-12 text-lg opacity-70"
                      aria-label="Email address (read-only)"
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 2: Professional Details */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-lg flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Location <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="location"
                      placeholder="City, State"
                      value={profileData.location}
                      onChange={handleInputChange}
                      className="glass-panel border-primary/30 neon-glow-hover h-12 text-lg"
                      required
                      aria-required="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="skills" className="text-lg flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      Skills <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="skills"
                      placeholder="e.g., Electrical, Plumbing, Carpentry"
                      value={profileData.skills}
                      onChange={handleInputChange}
                      className="glass-panel border-primary/30 neon-glow-hover h-12 text-lg"
                      required
                      aria-required="true"
                    />
                    <p className="text-sm text-muted-foreground">
                      Separate multiple skills with commas
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Bio */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-lg">
                      About You
                    </Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell us about your experience, what you're looking for, and your career goals..."
                      value={profileData.bio}
                      onChange={handleInputChange}
                      className="glass-panel border-primary/30 neon-glow-hover min-h-40 text-lg"
                      rows={6}
                    />
                    <p className="text-sm text-muted-foreground">
                      This helps mentors and employers understand your background
                    </p>
                  </div>

                  {/* Summary */}
                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-base">Profile Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p><strong>Name:</strong> {profileData.name}</p>
                      <p><strong>Location:</strong> {profileData.location}</p>
                      <p><strong>Skills:</strong> {profileData.skills}</p>
                      {profileData.phone && <p><strong>Phone:</strong> {profileData.phone}</p>}
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-4">
                {currentStep > 1 && (
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    className="flex-1 glass-panel border-primary/30"
                    disabled={isSaving}
                  >
                    Previous
                  </Button>
                )}
                
                {currentStep < 3 ? (
                  <Button
                    onClick={nextStep}
                    className="flex-1 bg-gradient-to-r from-primary to-accent neon-glow-hover"
                  >
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleComplete}
                    disabled={isSaving}
                    className="flex-1 bg-gradient-to-r from-primary to-accent neon-glow-hover"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating Profile...
                      </>
                    ) : (
                      <>
                        Complete Setup
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                )}
              </div>

              {/* Skip Option */}
              {currentStep < 3 && (
                <button
                  onClick={() => navigate("/dashboard")}
                  className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Skip for now
                </button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileSetup;
