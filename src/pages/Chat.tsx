import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Loader2, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import OpenAI from "openai";

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
};

const Chat = () => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm your AI career advisor. How can I help you today?",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  // OpenAI API key from environment variable
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  
  const openai = new OpenAI({
    apiKey: apiKey || 'dummy-key', // Provide fallback to avoid initialization error
    dangerouslyAllowBrowser: true // Note: In production, use a backend API
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        // Set language based on user preference (default to English)
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsRecording(false);
          
          // Show success feedback
          toast({
            title: "Voice Captured",
            description: `Recognized: "${transcript}"`,
          });
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
          
          // Don't show toast for 'aborted' errors (user stopped)
          if (event.error === 'aborted') return;
          
          let errorMessage = "Could not recognize speech. Please try again.";
          if (event.error === 'no-speech') {
            errorMessage = "No speech detected. Please speak clearly.";
          } else if (event.error === 'not-allowed') {
            errorMessage = "Microphone access denied. Please enable microphone permissions.";
          } else if (event.error === 'network') {
            errorMessage = "Network error. Voice recognition requires internet connection.";
          } else if (event.error === 'audio-capture') {
            errorMessage = "No microphone detected. Please check your device.";
          }
          
          // Only show error toast, not persistent notification
          toast({
            title: "Voice Input Error",
            description: errorMessage,
            variant: "destructive",
            duration: 3000, // Auto-dismiss after 3 seconds
          });
        };

        recognitionRef.current.onend = () => {
          setIsRecording(false);
        };
      } else {
        console.warn('Speech recognition not supported in this browser');
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, [toast]);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      toast({
        title: "Not Supported",
        description: "Speech recognition is not supported in your browser. Try Chrome or Edge.",
        variant: "destructive",
        duration: 4000,
      });
      return;
    }

    if (isRecording) {
      try {
        recognitionRef.current.stop();
        setIsRecording(false);
      } catch (error) {
        console.error("Error stopping recognition:", error);
        setIsRecording(false);
      }
    } else {
      try {
        setIsRecording(true);
        recognitionRef.current.start();
      } catch (error: any) {
        console.error("Error starting recognition:", error);
        setIsRecording(false);
        
        let errorMessage = "Failed to start voice input.";
        if (error.message?.includes('not-allowed')) {
          errorMessage = "Microphone access denied. Please allow microphone access in your browser settings.";
        } else if (error.message?.includes('network')) {
          errorMessage = "Voice recognition requires internet connection.";
        }
        
        toast({
          title: "Voice Input Error",
          description: errorMessage,
          variant: "destructive",
          duration: 4000,
        });
      }
    }
  };

  const speakText = (text: string) => {
    if (!synthRef.current || !speechEnabled) return;

    // Cancel any ongoing speech
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
  };

  const toggleSpeech = () => {
    setSpeechEnabled(!speechEnabled);
    if (isSpeaking && synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    // Check if API key is configured
    if (!apiKey || apiKey === 'dummy-key') {
      toast({
        title: "API Key Missing",
        description: "Please add your OpenAI API key to the .env file. Create a .env file with VITE_OPENAI_API_KEY=your-key-here",
        variant: "destructive",
      });
      return;
    }

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
    };

    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a helpful multilingual career advisor for blue-collar workers specializing in skilled trades. 

Key Guidelines:
- Provide practical, actionable advice on skills, training, job opportunities, and career growth
- Focus on trades like electrical work, plumbing, welding, carpentry, construction, HVAC, mechanics, etc.
- Support queries in multiple languages (English, Hindi, Tamil, Bengali) and respond in the user's language
- Be encouraging, professional, and empathetic
- Suggest relevant courses, certifications, and apprenticeship opportunities
- Provide job search tips, interview preparation, and salary negotiation advice
- Recommend safety practices and industry best practices
- Keep responses concise and easy to understand (suitable for varying education levels)

If the user asks in Hindi, Tamil, or Bengali, respond in that language. Always be supportive and motivational.`
          },
          ...currentMessages.map(msg => ({
            role: msg.sender === "user" ? "user" as const : "assistant" as const,
            content: msg.text
          }))
        ],
        max_tokens: 500,
      });

      const botMessage: Message = {
        id: currentMessages.length + 1,
        text: response.choices[0]?.message?.content || "Sorry, I couldn't generate a response.",
        sender: "bot",
      };

      setMessages([...currentMessages, botMessage]);
      
      // Speak the bot's response if speech is enabled
      if (speechEnabled && response.choices[0]?.message?.content) {
        speakText(response.choices[0].message.content);
      }
    } catch (error: any) {
      console.error("OpenAI API Error:", error);
      
      let errorMessage = "Failed to get response from AI.";
      
      if (error?.status === 401) {
        errorMessage = "Invalid API key. Please check your OpenAI API key in the .env file.";
      } else if (error?.status === 429) {
        errorMessage = "Rate limit exceeded. Please try again later.";
      } else if (error?.status === 500) {
        errorMessage = "OpenAI server error. Please try again later.";
      } else if (error?.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-8 px-4">
      <div className="container mx-auto max-w-4xl h-[calc(100vh-10rem)] sm:h-[calc(100vh-12rem)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 sm:mb-6"
        >
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">AI Career Advisor</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Get personalized career guidance</p>
        </motion.div>

        {/* Chat container */}
        <div className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col h-[calc(100%-4rem)] sm:h-[calc(100%-5rem)]">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-3 sm:space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex gap-3 ${
                    message.sender === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === "bot"
                        ? "bg-gradient-to-br from-primary to-accent neon-glow"
                        : "bg-secondary"
                    }`}
                  >
                    {message.sender === "bot" ? (
                      <Bot className="h-4 w-4 sm:h-5 sm:w-5" />
                    ) : (
                      <User className="h-4 w-4 sm:h-5 sm:w-5" />
                    )}
                  </div>
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] p-3 sm:p-4 rounded-2xl ${
                      message.sender === "bot"
                        ? "glass-panel"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <p className="text-sm sm:text-base whitespace-pre-wrap">{message.text}</p>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-primary to-accent neon-glow">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="glass-panel p-4 rounded-2xl">
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 sm:p-6 border-t border-white/10">
            <div className="flex gap-2 sm:gap-3 items-center">
              <Button
                onClick={toggleRecording}
                variant={isRecording ? "destructive" : "outline"}
                size="icon"
                className={`flex-shrink-0 h-10 w-10 sm:h-11 sm:w-11 ${isRecording ? 'animate-pulse' : ''}`}
                aria-label={isRecording ? "Stop recording" : "Start voice input"}
              >
                {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
              <Input
                placeholder={isRecording ? "Listening..." : "Type your message..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                className="glass-panel border-primary/30 neon-glow-hover h-10 sm:h-12 text-sm sm:text-base"
                disabled={isRecording}
              />
              <Button
                onClick={toggleSpeech}
                variant="outline"
                size="icon"
                className="flex-shrink-0 h-10 w-10 sm:h-11 sm:w-11"
                aria-label={speechEnabled ? "Disable voice output" : "Enable voice output"}
              >
                {speechEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
              </Button>
              <Button
                onClick={sendMessage}
                disabled={isLoading || isRecording}
                className="neon-glow-hover bg-gradient-to-r from-primary to-accent px-4 sm:px-6 h-10 sm:h-12"
                aria-label="Send message"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              </Button>
            </div>
            {isRecording && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs sm:text-sm text-muted-foreground mt-2 text-center"
              >
                🎤 Listening... Speak now
              </motion.p>
            )}
            {isSpeaking && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs sm:text-sm text-muted-foreground mt-2 text-center"
              >
                🔊 Speaking...
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
