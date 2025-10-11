import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Mail, Phone, MapPin, Briefcase, LogOut, Camera, Upload } from "lucide-react";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  location: string;
  skills: string;
  bio: string;
  photoURL?: string;
}

const Profile = () => {
  const { user, loading: authLoading, signOut } = useFirebaseAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    name: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    bio: "",
    photoURL: "",
  });

  useEffect(() => {
    // Wait for auth to finish loading
    if (authLoading) return;

    // Redirect if not authenticated
    if (!user) {
      navigate("/login");
      return;
    }

    // Load profile data from Firestore
    const loadProfile = async () => {
      setIsLoadingProfile(true);
      try {
        const docRef = doc(db, "profiles", user.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data() as ProfileData;
          setProfileData({
            ...data,
            email: user.email || data.email,
          });
        } else {
          // New profile - just set email from Firebase auth
          setProfileData(prev => ({ ...prev, email: user.email || "" }));
        }
      } catch (error: any) {
        console.error("Error loading profile:", error);
        // Don't show error if it's just permission denied on first load
        // Just initialize with email from auth
        if (error.code !== 'permission-denied') {
          toast({
            title: "Note",
            description: "Starting with a fresh profile",
          });
        }
        setProfileData(prev => ({ ...prev, email: user.email || "" }));
      } finally {
        setIsLoadingProfile(false);
      }
    };

    loadProfile();
  }, [user, authLoading, navigate, toast]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setProfileData(prev => ({ ...prev, [id]: value }));
  };

  const handleSaveProfile = async () => {
    if (!user) {
      toast({
        title: "Error",
        description: "You must be logged in to save your profile",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    setIsSaving(true);
    try {
      const docRef = doc(db, "profiles", user.uid);
      await setDoc(docRef, {
        ...profileData,
        updatedAt: new Date().toISOString(),
      }, { merge: true }); // Use merge to avoid overwriting

      toast({
        title: "Success",
        description: "Profile saved successfully! Redirecting to dashboard...",
      });
      
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error: any) {
      console.error("Error saving profile:", error);
      
      // Provide more specific error messages
      let errorMessage = "Failed to save profile";
      if (error.code === 'permission-denied') {
        errorMessage = "Permission denied. Please check Firestore security rules.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed out",
        description: "You have been signed out successfully",
      });
      navigate("/");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to sign out",
        variant: "destructive",
      });
    }
  };

  // Show loading only while auth is being determined
  if (authLoading) {
    return (
      <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // If auth loaded but no user, redirect will happen in useEffect
  if (!user) {
    return null;
  }

  // Show loading while fetching profile data
  if (isLoadingProfile) {
    return (
      <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Your Profile</h1>
            <p className="text-muted-foreground">Update your information</p>
          </div>
          <Button
            variant="outline"
            onClick={handleSignOut}
            className="glass-panel border-primary/30 neon-glow-hover"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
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
                value={profileData.name}
                onChange={handleInputChange}
                disabled={isSaving}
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
                value={profileData.email}
                onChange={handleInputChange}
                disabled={true}
                className="glass-panel border-primary/30 neon-glow-hover h-12 opacity-70"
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
                value={profileData.phone}
                onChange={handleInputChange}
                disabled={isSaving}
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
                value={profileData.location}
                onChange={handleInputChange}
                disabled={isSaving}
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
                value={profileData.skills}
                onChange={handleInputChange}
                disabled={isSaving}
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
                value={profileData.bio}
                onChange={handleInputChange}
                disabled={isSaving}
                className="glass-panel border-primary/30 neon-glow-hover min-h-32"
              />
            </div>
          </div>

          <Button 
            onClick={handleSaveProfile}
            disabled={isSaving}
            className="w-full h-14 text-lg bg-gradient-to-r from-primary to-accent neon-glow-hover"
          >
            {isSaving ? "Saving..." : "Save Profile"}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
