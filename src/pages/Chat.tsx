import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Loader2 } from "lucide-react";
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
            content: "You are a helpful career advisor for blue-collar workers. Provide practical advice on skills, training, job opportunities, and career growth in trades like electrical work, plumbing, welding, construction, etc."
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
      <div className="container mx-auto max-w-4xl h-[calc(100vh-12rem)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">AI Career Advisor</h1>
          <p className="text-muted-foreground">Get personalized career guidance</p>
        </motion.div>

        {/* Chat container */}
        <div className="glass-panel rounded-3xl overflow-hidden flex flex-col h-[calc(100%-5rem)]">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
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
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === "bot"
                        ? "bg-gradient-to-br from-primary to-accent neon-glow"
                        : "bg-secondary"
                    }`}
                  >
                    {message.sender === "bot" ? (
                      <Bot className="h-5 w-5" />
                    ) : (
                      <User className="h-5 w-5" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl ${
                      message.sender === "bot"
                        ? "glass-panel"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.text}</p>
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
          <div className="p-6 border-t border-white/10">
            <div className="flex gap-3">
              <Input
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                className="glass-panel border-primary/30 neon-glow-hover h-12"
              />
              <Button
                onClick={sendMessage}
                disabled={isLoading}
                className="neon-glow-hover bg-gradient-to-r from-primary to-accent px-6"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
