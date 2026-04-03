"use client";

import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'bot', text: 'Hi! How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Listen for the custom event to open the chat window from other components
  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-chatbot', handleOpenChat);
    return () => window.removeEventListener('open-chatbot', handleOpenChat);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newUserMsg: Message = { id: Date.now().toString(), sender: 'user', text: userText };
    
    setMessages((prev) => [...prev, newUserMsg]);
    setInput('');
    setIsTyping(true);

    // Smart responses based on platform features
    setTimeout(() => {
      let botResponse = "I can help you connect with doctors or guide you. What do you need assistance with?";
      const lowerInput = userText.toLowerCase();

      if (lowerInput.includes('emergency') || lowerInput.includes('urgent') || lowerInput.includes('immediate')) {
        botResponse = "🚨 For immediate action during a medical emergency, please contact local emergency services or call our priority care line at +1 234 567 890 immediately.";
      } else if (lowerInput.includes('doctor') || lowerInput.includes('consultation')) {
        botResponse = "You can connect with a verified doctor by clicking 'Submit a Request'. For immediate clinical guidance, you can also call our support desk directly.";
      } else if (lowerInput.includes('call') || lowerInput.includes('phone') || lowerInput.includes('contact')) {
        botResponse = "You can reach us for immediate assistance by calling +1 234 567 890. Our team is ready to help you.";
      } else if (lowerInput.includes('help') || lowerInput.includes('support')) {
        botResponse = "I'm here to help. Please describe your situation, or call +1 234 567 890 for immediate assistance from our team.";
      } else if (lowerInput.includes('free') || lowerInput.includes('cost')) {
        botResponse = "CareLink is 100% free for patients. Our goal is to make healthcare support accessible to everyone.";
      } else if (lowerInput.includes('secure') || lowerInput.includes('privacy') || lowerInput.includes('safe')) {
        botResponse = "Your health data is fully encrypted (256-bit) and kept strictly private. Only authorized medical staff can see your request.";
      } else if (lowerInput.includes('volunteer') || lowerInput.includes('ngo')) {
        botResponse = "We work with many verified NGO volunteers to provide support. Mention your specific needs in the 'Submit Request' message area.";
      } else if (lowerInput.includes('fever') || lowerInput.includes('pain') || lowerInput.includes('sick') || lowerInput.includes('cough')) {
        botResponse = "I'm sorry you're not feeling well. To get medical advice for your symptoms, please submit a request to speak with one of our doctors directly. For immediate care, please call +1 234 567 890.";
      } else if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
        botResponse = "Hi there! I am your CareLink assistant. I can help you connect with doctors or explain our services. For immediate action, you can always call us directly.";
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), sender: 'bot', text: botResponse }
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSendText = (text: string) => {
    setInput(text);
    // Use a small timeout to let the input update, then synthesize event
    setTimeout(() => {
      handleSend({ preventDefault: () => {} } as React.FormEvent);
    }, 0);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-primary text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-primary-hover transition-all z-50 focus:outline-none ${
          isOpen ? 'opacity-0 pointer-events-none scale-75' : 'opacity-100 scale-100'
        }`}
        aria-label="Open Chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Box Panel */}
      <div
        className={`fixed bottom-6 right-6 w-[350px] max-w-[calc(100vw-3rem)] h-[550px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 transform origin-bottom-right z-50 border border-border ${
          isOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0 pointer-events-none'
        }`}
      >
        {/* Chat Header */}
        <div className="bg-primary px-5 py-4 flex items-center justify-between text-white shadow-sm z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide">CareLink Assistant</h3>
              <p className="text-xs text-white/80 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Online
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors focus:outline-none"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-5 bg-surface space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="flex max-w-[85%] items-end gap-2">
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mb-1">
                    <Bot className="w-3.5 h-3.5 text-primary" />
                  </div>
                )}
                
                <div
                  className={`px-4 py-2.5 rounded-2xl text-[14px] leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white rounded-br-sm'
                      : 'bg-white border border-border text-text-main rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-text-main/10 flex items-center justify-center shrink-0 mb-1">
                    <User className="w-3.5 h-3.5 text-text-main/60" />
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex w-full justify-start">
              <div className="flex max-w-[85%] items-end gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mb-1">
                  <Bot className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="px-4 py-3.5 rounded-2xl bg-white border border-border rounded-bl-sm flex items-center gap-1.5 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-text-muted/40 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-text-muted/40 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-text-muted/40 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies Area */}
        {!isTyping && (
          <div className="px-4 py-3 bg-surface border-t border-border flex items-center gap-2 overflow-x-auto whitespace-nowrap hide-scrollbar">
            {['Talk to Doctor', 'Get Help', 'Emergency'].map((reply) => (
              <button
                key={reply}
                onClick={() => {
                  setInput(reply);
                  setTimeout(() => handleSend({ preventDefault: () => {} } as React.FormEvent), 10);
                }}
                className="text-[13px] font-bold px-3.5 py-1.5 rounded-full border border-primary/30 text-primary bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-colors flex-shrink-0"
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        {/* Chat Input Area */}
        <div className="p-4 bg-white border-t border-border focus-within:ring-2 focus-within:ring-primary/20 z-10 transition-all">
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-surface border border-surface-border outline-none text-sm px-4 py-2.5 rounded-full placeholder:text-text-muted text-text-main"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 bg-primary text-white rounded-full hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-1"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
