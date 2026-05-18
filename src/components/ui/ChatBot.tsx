"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

type Message = {
  role: "user" | "bot";
  content: string;
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hi there! I'm the IRA Skincare Assistant. Are you looking for product recommendations, help with an order, or something else?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, history: messages })
      });

      if (!res.ok) throw new Error("API failed");
      
      const data = await res.json();
      setMessages(prev => [...prev, { role: "bot", content: data.reply }]);
    } catch (error) {
      console.error(error);
      // Fallback response if API fails
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          role: "bot", 
          content: "I'm having a little trouble connecting right now, but I'd highly recommend checking out our Routine Builder or taking our Skin Quiz for personalized recommendations!" 
        }]);
        setIsTyping(false);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-16 right-0 w-[350px] bg-white rounded-2xl shadow-2xl border border-ira-deep/10 overflow-hidden flex flex-col"
            style={{ height: '450px' }}
          >
            {/* Header */}
            <div className="bg-ira-deep p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-ira-sage" />
                <span className="font-display font-medium">IRA Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-ira-cream/30">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-sans ${
                    msg.role === "user" 
                      ? "bg-ira-deep text-white rounded-br-sm" 
                      : "bg-ira-beige text-ira-deep rounded-bl-sm"
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-ira-beige text-ira-deep p-3 rounded-2xl rounded-bl-sm flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-ira-deep/40 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-ira-deep/40 animate-bounce delay-75" />
                    <div className="w-2 h-2 rounded-full bg-ira-deep/40 animate-bounce delay-150" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-ira-deep/10">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-ira-cream border-none rounded-full px-4 py-2 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-ira-deep"
                />
                <Button variant="primary" size="sm" onClick={handleSend} disabled={!input.trim() || isTyping} className="rounded-full w-9 h-9 shrink-0 p-0 flex items-center justify-center">
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-ira-deep text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
}
