import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import DailyIframe from "@daily-co/daily-js";
import { Video, VideoOff, Mic, MicOff, PhoneOff, Calendar } from "lucide-react";

const MentorVideo = () => {
  const [callFrame, setCallFrame] = useState<any>(null);
  const [isInCall, setIsInCall] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // TODO: Replace with your Daily.co room URL
  const DAILY_ROOM_URL = "https://your-domain.daily.co/your-room";

  const startCall = async () => {
    if (!containerRef.current) return;

    const frame = DailyIframe.createFrame(containerRef.current, {
      iframeStyle: {
        width: '100%',
        height: '600px',
        border: 'none',
        borderRadius: '1.5rem',
      },
      showLeaveButton: true,
    });

    await frame.join({ url: DAILY_ROOM_URL });
    setCallFrame(frame);
    setIsInCall(true);
  };

  const endCall = () => {
    if (callFrame) {
      callFrame.leave();
      callFrame.destroy();
      setCallFrame(null);
      setIsInCall(false);
    }
  };

  const toggleCamera = () => {
    if (callFrame) {
      callFrame.setLocalVideo(!isCameraOn);
      setIsCameraOn(!isCameraOn);
    }
  };

  const toggleMic = () => {
    if (callFrame) {
      callFrame.setLocalAudio(!isMicOn);
      setIsMicOn(!isMicOn);
    }
  };

  useEffect(() => {
    return () => {
      if (callFrame) {
        callFrame.destroy();
      }
    };
  }, [callFrame]);

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Video Session</h1>
          <p className="text-muted-foreground">Connect with your mentor face-to-face</p>
        </motion.div>

        {!isInCall ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="glass-panel p-8 text-center space-y-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center neon-glow">
                <Video className="h-10 w-10" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Ready to connect?</h2>
                <p className="text-muted-foreground">
                  Start a video call with your mentor
                </p>
              </div>
              <Button
                onClick={startCall}
                className="w-full h-14 text-lg bg-gradient-to-r from-primary to-accent neon-glow-hover"
              >
                <Video className="mr-2 h-5 w-5" />
                Start Video Call
              </Button>
              <p className="text-sm text-muted-foreground">
                Make sure your camera and microphone are enabled
              </p>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div ref={containerRef} className="glass-panel rounded-3xl overflow-hidden" />
            
            <div className="flex justify-center gap-4">
              <Button
                onClick={toggleCamera}
                variant={isCameraOn ? "default" : "secondary"}
                size="lg"
                className="neon-glow-hover"
              >
                {isCameraOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
              </Button>
              <Button
                onClick={toggleMic}
                variant={isMicOn ? "default" : "secondary"}
                size="lg"
                className="neon-glow-hover"
              >
                {isMicOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </Button>
              <Button
                onClick={endCall}
                variant="destructive"
                size="lg"
                className="neon-glow-hover"
              >
                <PhoneOff className="h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MentorVideo;
