import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello 👋, how are you??",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const responseTimeoutRef = useRef<number | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: (globalThis.crypto?.randomUUID?.() || Date.now().toString()),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response
    if (responseTimeoutRef.current) {
      clearTimeout(responseTimeoutRef.current);
    }
    const timeoutId = window.setTimeout(() => {
      const botResponse = generateBotResponse(userMessage.text);
      const botMessage: Message = {
        id: (globalThis.crypto?.randomUUID?.() || (Date.now() + 1).toString()),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
      responseTimeoutRef.current = null;
    }, 1000 + Math.random() * 1000);
    responseTimeoutRef.current = timeoutId;
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.trim().toLowerCase();

    // Profanity filter (basic)
    const profanity = [
      "fuck", "shit", "bitch", "asshole", "bastard", "dick", "cunt", "motherfucker"
    ];
    if (profanity.some(word => input.includes(word))) {
      return "Let's keep it respectful, please. How can I assist you about my profile?";
    }

    // Greetings
    if (["hello", "hi", "hey", "yo", "hola"].some(g => input.includes(g))) {
      return "Hello there! 👋 How can I help you today? You can ask about my education, projects, skills, or contact details.";
    }

    if (input.includes("how are you")) {
      return "I'm doing great, thanks for asking! 😊 How about you?";
    }

    // About / name intents
    if (
      input.includes("yejju sathya sai") ||
      input.includes("sathya sai") ||
      input.includes("about you") ||
      input.includes("who are you") ||
      input.includes("about")
    ) {
      return "I'm Yejju Sathya Sai — an aspiring developer focused on web development and AI/ML. I love building clean UIs, performant React apps, and experimenting with data-driven features. Feel free to ask about my education, projects, skills, or how to reach me.";
    }

    // Education
    if (input.includes("education") || input.includes("study") || input.includes("college") || input.includes("degree")) {
      return "Education: Strong foundation in Computer Science with focus on frontend engineering and AI/ML. Comfortable with TypeScript, React, and modern tooling (Vite, Tailwind, shadcn/ui).";
    }

    // Projects
    if (input.includes("projects") || input.includes("project") || input.includes("work")) {
      return "Projects: Built a modern React + Vite portfolio with animated UI, a chatbot widget, and reusable shadcn/ui components. Also worked on data visualization and interactive components using Framer Motion and Recharts. Check the Projects section for details. 🚀";
    }

    // Skills
    if (input.includes("skills") || input.includes("tech stack") || input.includes("stack") || input.includes("technologies")) {
      return "Skills: TypeScript, React, React Router, Framer Motion, shadcn/ui, TailwindCSS, Radix UI, TanStack Query, Node basics, Git/GitHub, and familiarity with AI/ML concepts.";
    }

    // Contact
    if (input.includes("contact") || input.includes("email") || input.includes("reach") || input.includes("connect")) {
      return "Contact: You can reach me via the Contact section on this site or email me at ysathyasai.dev@gmail.com 📧";
    }

    // GitHub / code
    if (input.includes("github") || input.includes("code") || input.includes("repo") || input.includes("repository")) {
      return "GitHub: I keep my code and experiments on GitHub. Explore my repositories to see what I'm building and learning. 🔗";
    }

    // Thanks / closing
    if (input.includes("thank")) {
      return "You're welcome! 😊 Anything else you'd like to know about my background or projects?";
    }
    if (input.includes("bye") || input.includes("goodbye") || input.includes("see you")) {
      return "Goodbye! Feel free to come back if you have more questions! 👋";
    }

    // Default responses
    const defaultResponses = [
      "I can tell you about my education, projects, skills, or how to contact me.",
      "Great question! Want to hear about my projects, skills, or education?",
      "I'm here to help. Ask me about my portfolio, GitHub, or contact details.",
      "Could you clarify? I can share details on education, projects, and skills.",
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
      >
        <Button
          onClick={toggleChat}
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
          size="icon"
          aria-label={isOpen ? "Close chat" : "Open chat"}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-6 w-6" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircle className="h-6 w-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 w-80 max-h-96"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
          >
            <Card className="h-full shadow-2xl border-0 bg-background/95 backdrop-blur-sm">
              {/* Chat Header */}
              <div className="bg-primary text-primary-foreground p-4 rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Portfolio Assistant</h3>
                    <p className="text-xs opacity-90">Ask me anything!</p>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <CardContent className="p-0 h-80 overflow-hidden">
                <div className="h-full flex flex-col">
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    <AnimatePresence>
                      {messages.map((message) => (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, x: message.sender === "user" ? 20 : -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                          className={`flex gap-3 ${
                            message.sender === "user" ? "justify-end" : "justify-start"
                          }`}
                        >
                          {message.sender === "bot" && (
                            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                              <Bot className="h-4 w-4 text-primary" />
                            </div>
                          )}
                          <div
                            className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                              message.sender === "user"
                                ? "bg-primary text-primary-foreground rounded-br-md"
                                : "bg-muted text-foreground rounded-bl-md"
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                          {message.sender === "user" && (
                            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                              <User className="h-4 w-4 text-primary" />
                            </div>
                          )}
                        </motion.div>
                      ))}
                      
                      {/* Typing Indicator */}
                      {isTyping && (
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex gap-3 justify-start"
                        >
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <Bot className="h-4 w-4 text-primary" />
                          </div>
                          <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-2">
                            <div className="flex space-x-1">
                              <motion.div
                                className="h-2 w-2 bg-foreground/50 rounded-full"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                              />
                              <motion.div
                                className="h-2 w-2 bg-foreground/50 rounded-full"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                              />
                              <motion.div
                                className="h-2 w-2 bg-foreground/50 rounded-full"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Chat Input */}
                  <div className="p-4 border-t bg-muted/30">
                    <div className="flex gap-2">
                      <Input
                        ref={inputRef}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask a question..."
                        className="flex-1 border-0 bg-background focus-visible:ring-1 focus-visible:ring-primary"
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!inputValue.trim() || isTyping}
                        size="icon"
                        className="h-10 w-10"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
