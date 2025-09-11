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
      text: "Hello! 👋 Welcome to my portfolio! I'm here to help you learn about my background, projects, and skills. What would you like to know?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<string[]>([]);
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
    
    // Update conversation context
    setConversationContext(prev => [...prev.slice(-3), userMessage.text.toLowerCase()]);
    
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response
    if (responseTimeoutRef.current) {
      clearTimeout(responseTimeoutRef.current);
    }
    const timeoutId = window.setTimeout(() => {
      const botResponse = generateBotResponse(userMessage.text, conversationContext);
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

  const generateBotResponse = (userInput: string, context: string[] = []): string => {
    const input = userInput.trim().toLowerCase();
    const words = input.split(/\s+/);
    const recentContext = context.join(' ').toLowerCase();

    // Enhanced profanity filter
    const profanity = [
      "fuck", "shit", "bitch", "asshole", "bastard", "dick", "cunt", "motherfucker",
      "damn", "hell", "crap", "stupid", "idiot", "moron"
    ];
    if (profanity.some(word => input.includes(word))) {
      return "I appreciate respectful conversation! 😊 How can I help you learn about my portfolio, projects, or skills?";
    }

    // Enhanced greetings with context
    if (["hello", "hi", "hey", "yo", "hola", "greetings", "good morning", "good afternoon", "good evening"].some(g => input.includes(g))) {
      const greetings = [
        "Hello! 👋 Welcome to my portfolio! I'm here to help you learn about my background, projects, and skills. What would you like to know?",
        "Hi there! 😊 Thanks for visiting! I can tell you about my education, projects, technical skills, or how to get in touch. What interests you most?",
        "Hey! 👋 Great to meet you! I'm excited to share about my journey in web development and AI/ML. What would you like to explore first?"
      ];
      return greetings[Math.floor(Math.random() * greetings.length)];
    }

    if (input.includes("how are you") || input.includes("how do you do")) {
      return "I'm doing fantastic, thank you for asking! 😊 I'm excited to help you learn about my work and background. How about you? What brings you to my portfolio today?";
    }

    // Enhanced about section with more personality
    if (
      input.includes("yejju sathya sai") ||
      input.includes("sathya sai") ||
      input.includes("about you") ||
      input.includes("who are you") ||
      input.includes("tell me about yourself") ||
      input.includes("introduce yourself") ||
      (input.includes("about") && !input.includes("project") && !input.includes("skill"))
    ) {
      return "I'm Yejju Sathya Sai, a passionate Computer Science student specializing in web development and AI/ML! 🚀 I love creating beautiful, functional user interfaces and exploring the intersection of technology and creativity. I'm particularly drawn to React development, modern JavaScript frameworks, and machine learning applications. When I'm not coding, I enjoy learning about new technologies and contributing to open-source projects. What aspect of my journey would you like to explore?";
    }

    // Enhanced education with more details
    if (input.includes("education") || input.includes("study") || input.includes("college") || input.includes("degree") || input.includes("university") || input.includes("school")) {
      return "I'm currently pursuing Computer Science at Government Institute of Electronics, where I'm building a strong foundation in both theoretical computer science and practical development skills. My coursework covers algorithms, data structures, software engineering, and AI/ML fundamentals. I'm particularly passionate about frontend development and have been diving deep into modern web technologies like React, TypeScript, and various UI frameworks. I believe in continuous learning and staying updated with the latest industry trends! 📚";
    }

    // Enhanced projects with specific details and context awareness
    if (input.includes("projects") || input.includes("project") || input.includes("work") || input.includes("portfolio") || input.includes("built")) {
      let response = "I've worked on several exciting projects! This portfolio itself is one of my recent creations - built with React, TypeScript, Vite, and styled with Tailwind CSS and shadcn/ui components. I've implemented smooth animations with Framer Motion, created interactive data visualizations, and built this intelligent chatbot you're chatting with! 🎨";
      
      if (recentContext.includes("react") || recentContext.includes("frontend")) {
        response += " Since you're interested in React, I've focused heavily on modern React patterns, hooks, and component architecture in my projects.";
      }
      if (recentContext.includes("ai") || recentContext.includes("ml")) {
        response += " I've also experimented with AI/ML integration in web applications, exploring how to make interfaces more intelligent and user-friendly.";
      }
      
      response += " I've also worked on data visualization projects using Recharts, implemented responsive designs, and experimented with various UI/UX patterns. Each project teaches me something new about clean code, performance optimization, and user experience. Would you like to know more about any specific project or technology I've used?";
      return response;
    }

    // Enhanced skills with categorization
    if (input.includes("skills") || input.includes("tech stack") || input.includes("stack") || input.includes("technologies") || input.includes("languages") || input.includes("tools")) {
      return "My technical skills span several areas! 🛠️\n\n**Frontend:** TypeScript, JavaScript, React, React Router, HTML5, CSS3, Tailwind CSS\n**UI/UX:** shadcn/ui, Radix UI, Framer Motion, responsive design, accessibility\n**Tools:** Vite, Git/GitHub, Node.js basics, npm/yarn\n**Concepts:** AI/ML fundamentals, data structures, algorithms, software engineering principles\n**Learning:** Always exploring new frameworks and staying current with web development trends\n\nI believe in writing clean, maintainable code and following best practices. What specific technology or skill would you like to know more about?";
    }

    // Enhanced contact with multiple options
    if (input.includes("contact") || input.includes("email") || input.includes("reach") || input.includes("connect") || input.includes("get in touch") || input.includes("hire")) {
      return "I'd love to connect! 🤝 You can reach me through multiple channels:\n\n📧 **Email:** ysathyasai.dev@gmail.com\n💼 **LinkedIn:** Connect with me for professional networking\n🐙 **GitHub:** Check out my code and contributions\n📱 **Contact Form:** Use the contact section on this site\n\nI'm always excited to discuss new opportunities, collaborate on projects, or just chat about technology! Feel free to reach out - I typically respond within 24 hours.";
    }

    // Enhanced GitHub/code section
    if (input.includes("github") || input.includes("code") || input.includes("repo") || input.includes("repository") || input.includes("source code")) {
      return "My GitHub profile is where the magic happens! 🐙 You'll find repositories showcasing my projects, experiments, and learning journey. I believe in open-source collaboration and regularly contribute to projects I find interesting. My repositories include this portfolio, various React experiments, data visualization projects, and solutions to coding challenges. I also maintain documentation and README files to help others understand my code. Feel free to explore my repositories and don't hesitate to star or fork anything that interests you!";
    }

    // Enhanced experience and background
    if (input.includes("experience") || input.includes("background") || input.includes("career") || input.includes("professional")) {
      return "While I'm still building my professional experience as a student, I've been actively developing my skills through personal projects, coursework, and self-directed learning! 🎯 I've completed various coding challenges, built multiple web applications, and contributed to open-source projects. My approach focuses on understanding both the technical and business aspects of software development. I'm particularly interested in roles that combine frontend development with AI/ML applications. I'm always looking for opportunities to grow and contribute to meaningful projects!";
    }

    // Enhanced interests and hobbies
    if (input.includes("interest") || input.includes("hobby") || input.includes("passion") || input.includes("like") || input.includes("enjoy")) {
      return "I'm passionate about technology and its potential to solve real-world problems! 💡 Beyond coding, I love exploring new programming languages, contributing to open-source projects, and staying updated with the latest tech trends. I enjoy reading about AI/ML advancements, experimenting with new frameworks, and participating in coding communities. When I'm not coding, I like to learn about different cultures, read tech blogs, and sometimes work on creative coding projects. I believe in continuous learning and always being curious about how things work!";
    }

    // Enhanced thanks and appreciation
    if (input.includes("thank") || input.includes("thanks") || input.includes("appreciate")) {
      return "You're very welcome! 😊 I'm glad I could help you learn about my background and projects. Is there anything else you'd like to know? I'm always happy to share more details about my technical skills, specific projects, or how we might collaborate in the future!";
    }

    // Enhanced farewell
    if (input.includes("bye") || input.includes("goodbye") || input.includes("see you") || input.includes("farewell")) {
      return "Goodbye! 👋 It was great chatting with you! Feel free to come back anytime if you have more questions about my work or want to discuss potential opportunities. Have a wonderful day!";
    }

    // Enhanced question handling
    if (input.includes("what") || input.includes("how") || input.includes("why") || input.includes("when") || input.includes("where")) {
      const helpfulResponses = [
        "That's a great question! 🤔 I can help you with information about my education, projects, technical skills, or contact details. Could you be more specific about what you'd like to know?",
        "Interesting question! 💭 I'd be happy to help. Are you curious about my coding projects, educational background, or something else specific?",
        "I'd love to answer that! 🎯 To give you the best response, could you tell me more about what aspect of my work or background you're interested in?"
      ];
      return helpfulResponses[Math.floor(Math.random() * helpfulResponses.length)];
    }

    // Enhanced default responses with more helpful guidance
    const defaultResponses = [
      "I'm here to help! 😊 I can tell you about my education, projects, technical skills, or how to contact me. What would you like to explore?",
      "Great question! 💡 I'd be happy to share details about my background, coding projects, or technical expertise. What interests you most?",
      "I'm excited to help! 🚀 You can ask me about my React projects, AI/ML interests, educational background, or how we might connect. What would you like to know?",
      "Let me help you learn more! 🎯 I can share information about my skills, projects, education, or contact details. What specific topic interests you?",
      "I'd love to assist! 💫 Ask me about my web development experience, technical skills, educational journey, or how to get in touch. What would you like to explore?"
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

                  {/* Quick Response Suggestions */}
                  {messages.length <= 2 && (
                    <div className="px-4 py-2 border-t bg-muted/20">
                      <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                      <div className="flex flex-wrap gap-2">
                        {["Tell me about your projects", "What are your skills?", "How can I contact you?"].map((suggestion) => (
                          <button
                            key={suggestion}
                            onClick={() => {
                              setInputValue(suggestion);
                              setTimeout(() => handleSendMessage(), 100);
                            }}
                            className="text-xs px-2 py-1 bg-primary/10 hover:bg-primary/20 text-primary rounded-full transition-colors"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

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
