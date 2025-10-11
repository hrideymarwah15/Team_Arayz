import { Moon, Sun, Globe, ArrowLeft, Bell, User, Settings, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/hooks/use-language";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const { user, signOut } = useFirebaseAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [notificationCount] = useState(3); // TODO: Connect to real notification system
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिंदी" },
    { code: "ta", name: "தமிழ்" },
    { code: "bn", name: "বাংলা" },
  ];

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const canGoBack = location.pathname !== "/" && window.history.length > 1;

  // Get user initials for avatar fallback
  const getUserInitials = () => {
    if (!user?.email) return "U";
    return user.email.charAt(0).toUpperCase();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10 backdrop-blur-xl">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between" role="navigation" aria-label="Main navigation">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Back Button - Hidden on mobile, shown on tablet+ */}
          {canGoBack && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="neon-glow-hover hidden sm:flex"
              aria-label="Go back to previous page"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}

          {/* Mobile Menu Button - Only visible on small screens */}
          {user && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="neon-glow-hover sm:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          )}

          {/* Logo */}
          <button
            onClick={() => navigate(user ? "/dashboard" : "/")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            aria-label="SkillConnect home"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary via-accent to-primary animate-pulse neon-glow" />
            <span className="text-lg sm:text-xl font-bold gradient-text hidden xs:block">SkillConnect</span>
          </button>
        </div>

        {/* Desktop Navigation - Hidden on mobile */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="neon-glow-hover h-10 w-10"
                aria-label="Select language"
              >
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-panel border-white/10">
              <DropdownMenuLabel>Language</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as "en" | "hi" | "ta" | "bn")}
                  className={language === lang.code ? "bg-primary/20" : ""}
                >
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="neon-glow-hover relative overflow-hidden h-10 w-10"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {/* Notifications (only for logged-in users) */}
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="neon-glow-hover relative h-10 w-10"
                  aria-label={`Notifications, ${notificationCount} unread`}
                >
                  <Bell className="h-5 w-5" />
                  {notificationCount > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                      aria-label={`${notificationCount} unread notifications`}
                    >
                      {notificationCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-panel border-white/10 w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-96 overflow-y-auto">
                  {/* TODO: Map real notifications */}
                  <DropdownMenuItem>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">New course available</span>
                      <span className="text-sm text-muted-foreground">Advanced Welding Techniques</span>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">Mentor session scheduled</span>
                      <span className="text-sm text-muted-foreground">Tomorrow at 3:00 PM</span>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">New job match</span>
                      <span className="text-sm text-muted-foreground">Electrician position in your area</span>
                    </div>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Profile Menu (only for logged-in users) */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="neon-glow-hover rounded-full h-10 w-10"
                  aria-label="User profile menu"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || undefined} alt={user.email || "User"} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {getUserInitials()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-panel border-white/10 w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">My Account</p>
                    <p className="text-xs leading-none text-muted-foreground truncate">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/profile")}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              onClick={() => navigate("/login")}
              size="sm"
              className="bg-gradient-to-r from-primary to-accent neon-glow-hover"
              aria-label="Sign in to your account"
            >
              Sign In
            </Button>
          )}
        </div>

        {/* Mobile Navigation Menu - Only visible on mobile when toggled */}
        {mobileMenuOpen && user && (
          <div className="sm:hidden absolute top-16 left-0 right-0 glass-panel border-b border-white/10 backdrop-blur-xl animate-in slide-in-from-top-2">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {/* Mobile Back Button */}
              {canGoBack && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    navigate(-1);
                    setMobileMenuOpen(false);
                  }}
                  className="justify-start h-12 text-base"
                  aria-label="Go back to previous page"
                >
                  <ArrowLeft className="mr-3 h-5 w-5" />
                  Back
                </Button>
              )}

              {/* Mobile Theme Toggle */}
              <Button
                variant="ghost"
                onClick={() => {
                  toggleTheme();
                  setMobileMenuOpen(false);
                }}
                className="justify-start h-12 text-base"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="mr-3 h-5 w-5" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="mr-3 h-5 w-5" />
                    Dark Mode
                  </>
                )}
              </Button>

              {/* Mobile Language Selector */}
              <div className="border-t border-white/10 pt-2 mt-2">
                <p className="text-sm font-medium px-3 mb-2 text-muted-foreground">Language</p>
                {languages.map((lang) => (
                  <Button
                    key={lang.code}
                    variant="ghost"
                    onClick={() => {
                      setLanguage(lang.code as "en" | "hi" | "ta" | "bn");
                      setMobileMenuOpen(false);
                    }}
                    className={`justify-start h-12 text-base w-full ${
                      language === lang.code ? "bg-primary/20" : ""
                    }`}
                  >
                    <Globe className="mr-3 h-5 w-5" />
                    {lang.name}
                  </Button>
                ))}
              </div>
            </nav>
          </div>
        )}

        {/* Mobile-only Profile Icon - Bottom right corner */}
        {user && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/profile")}
            className="sm:hidden fixed bottom-20 right-4 h-12 w-12 rounded-full neon-glow z-40 bg-gradient-to-br from-primary to-accent"
            aria-label="Go to profile"
          >
            <User className="h-6 w-6" />
          </Button>
        )}
      </nav>
    </header>
  );
};
