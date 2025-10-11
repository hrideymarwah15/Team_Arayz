import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, ArrowRight } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

const Signup = () => {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="glass-panel p-8 rounded-3xl neon-glow space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold gradient-text">Welcome</h1>
            <p className="text-muted-foreground">
              {step === "phone" ? "Enter your phone number" : "Enter verification code"}
            </p>
          </div>

          {step === "phone" ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-lg">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-12 h-14 text-lg glass-panel border-primary/30 neon-glow-hover"
                  />
                </div>
              </div>

              <Button
                onClick={() => setStep("otp")}
                className="w-full h-14 text-lg bg-gradient-to-r from-primary to-accent neon-glow-hover"
              >
                Send OTP
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-4">
                <Label className="text-lg">Enter 6-digit code</Label>
                <div className="flex justify-center">
                  <InputOTP maxLength={6}>
                    <InputOTPGroup>
                      {[...Array(6)].map((_, i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className="h-14 w-12 text-xl glass-panel border-primary/30 neon-glow-hover"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>

              <Button className="w-full h-14 text-lg bg-gradient-to-r from-primary to-accent neon-glow-hover">
                Verify & Continue
              </Button>

              <button
                onClick={() => setStep("phone")}
                className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Change phone number
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
