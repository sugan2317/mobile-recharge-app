import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, User, Bot } from 'lucide-react';
import { getPlanRecommendation } from '../services/geminiService';
import { Button } from './ui/Button';

// Predefined Quick Questions
const QUICK_QUESTIONS = [
    "Best plan for 28 days?",
    "Unlimited data plans",
    "Cheapest plan?",
    "How to recharge?",
    "Customer support"
];

export const Chatbot = ({ plans = [] }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Hi! I\'m your Revoke AI assistant. How can I help you today?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (text) => {
        const userText = text || inputValue.trim();
        if (!userText) return;

        // Add User Message
        const userMsg = { id: Date.now(), type: 'user', text: userText };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // AI Logic
        try {
            let botResponseText = "";

            // Handle simple predefined logic locally for instant speed, strictly fallback to AI for complex
            const lowerQuery = userText.toLowerCase();

            if (lowerQuery.includes('best plan for 28 days')) {
                botResponseText = "The best 28-day plan on Revoke includes 1.5 GB/day high-speed data, unlimited calls, 100 SMS/day, and OTT benefits like Prime Video and Airtel Xstream, making it ideal for daily use and streaming.";
            } else if (lowerQuery.includes('unlimited data plans')) {
                botResponseText = "Revoke unlimited data plans provide high-speed daily data, unlimited calls, and entertainment access with Prime Video and Airtel Xstream, perfect for heavy data users.";
            } else if (lowerQuery.includes('how') && (lowerQuery.includes('recharge') || lowerQuery.includes('buy'))) {
                botResponseText = "To recharge on Revoke: \n1. Enter your mobile number on the Home page.\n2. Select your Operator and Circle.\n3. Choose a plan and click 'Select'.\n4. Complete the payment securely.";
            } else if (lowerQuery.includes('customer support')) {
                botResponseText = "You can reach our 24/7 support team at support@revoke.com or call 1800-123-4567.";
            } else {
                // Use Gemini AI for plan-related or complex queries
                botResponseText = await getPlanRecommendation(userText, plans);
            }

            const botMsg = { id: Date.now() + 1, type: 'bot', text: botResponseText };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: "Sorry, I encountered an error. Please try again." }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${isOpen ? 'bg-red-500 rotate-90' : 'bg-gradient-to-r from-violet-600 to-indigo-600'
                    }`}
            >
                {isOpen ? <X color="white" size={28} /> : <MessageSquare color="white" size={28} />}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300 h-[500px]">

                    {/* Header */}
                    <div className="bg-premium-gradient p-4 text-white flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-full">
                            <Bot size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Swift Assistant</h3>
                            <p className="text-xs text-white/80 flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Online
                            </p>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50 space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.type === 'user' ? 'bg-gray-200' : 'bg-violet-100 text-violet-600'
                                    }`}>
                                    {msg.type === 'user' ? <User size={16} /> : <Sparkles size={16} />}
                                </div>
                                <div
                                    className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${msg.type === 'user'
                                        ? 'bg-violet-600 text-white rounded-br-none'
                                        : 'bg-white text-gray-700 shadow-sm border border-gray-100 rounded-bl-none whitespace-pre-wrap'
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center shrink-0">
                                    <Sparkles size={16} className="text-violet-600" />
                                </div>
                                <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-gray-100">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Questions (Chips) */}
                    <div className="px-4 py-2 bg-gray-50 flex gap-2 overflow-x-auto scrollbar-hide">
                        {QUICK_QUESTIONS.map((q, i) => (
                            <button
                                key={i}
                                onClick={() => handleSend(q)}
                                className="whitespace-nowrap px-3 py-1 bg-white border border-violet-100 text-violet-600 rounded-full text-xs font-medium hover:bg-violet-50 transition-colors"
                                disabled={isTyping}
                            >
                                {q}
                            </button>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            type="text"
                            placeholder="Ask anything..."
                            className="flex-1 bg-gray-50 border-transparent focus:border-violet-300 focus:bg-white focus:ring-0 rounded-xl px-4 text-sm transition-all"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            disabled={isTyping}
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={!inputValue.trim() || isTyping}
                            className="p-3 bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};
