"use client";

import { useState, useEffect } from "react";
import {
  Sparkles, ArrowRight, Play, Send, Bot,
  Mail, MessageSquare, Phone, Star, CheckCircle2,
} from "lucide-react";

type TabKey = "email" | "chat" | "phone";

const ticketData: Record<
  TabKey,
  { icon: typeof Mail; label: string; customer: string; message: string; aiReply: string }
> = {
  email: {
    icon: Mail, label: "Email", customer: "Sarah Chen",
    message: "Hi, I was charged twice for my subscription this month. Can you help me get a refund for the duplicate charge?",
    aiReply: "Hi Sarah, thank you for reaching out! I sincerely apologize for the duplicate charge. I've reviewed your account and can confirm the double billing. I've already processed a refund of $49.00 to your original payment method, which should appear in 3-5 business days. Is there anything else I can help you with?",
  },
  chat: {
    icon: MessageSquare, label: "Live Chat", customer: "Marcus T.",
    message: "Hey, I can't log into my account. It keeps saying 'invalid credentials' even though I'm using the right password.",
    aiReply: "Hi Marcus! I'm sorry you're having trouble logging in. This can happen if your password was recently reset or if there's a browser cache issue. I've sent a secure password reset link to your registered email. Could you try resetting your password and logging in again? Let me know if the issue persists!",
  },
  phone: {
    icon: Phone, label: "Phone", customer: "Emily R.",
    message: "I need to upgrade my plan to Enterprise but I'm not sure what features are included. Can someone walk me through it?",
    aiReply: "Hi Emily! Absolutely, I'd be happy to help. Our Enterprise plan includes unlimited AI auto-drafts, dedicated sentiment routing, custom SLA policies, 24/7 priority support, and a dedicated account manager. I've also scheduled a call with our solutions team for tomorrow at 2 PM EST. Does that work for you?",
  },
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState<TabKey>("email");
  const [typedReply, setTypedReply] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const current = ticketData[activeTab];

  useEffect(() => {
    setTypedReply("");
    setIsTyping(true);
    const fullText = current.aiReply;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedReply(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [activeTab, current.aiReply]);

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 radial-glow" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Headline & CTAs */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-accent-400" />
              <span className="text-sm text-slate-300">AI-Powered Helpdesk Copilot</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight animate-slide-up">
              Resolve tickets <span className="text-gradient">10× faster</span> with AI
            </h1>

            <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 animate-slide-up">
              PulseDesk drafts perfect replies, routes by sentiment, and gives your team
              real-time analytics — all in one beautiful, unified inbox.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up">
              <a
                href="#pricing"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="group inline-flex items-center justify-center gap-2 glass hover:bg-surface-2 text-white px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5">
                <Play className="w-5 h-5 text-accent-400" />
                Watch Demo
              </button>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-fade-in">
              <div className="flex -space-x-3">
                {["bg-brand-500", "bg-accent-500", "bg-purple-500", "bg-pink-500"].map(
                  (color, i) => (
                    <div key={i} className={`w-10 h-10 rounded-full ${color} border-2 border-bg flex items-center justify-center text-white text-xs font-bold`}>
                      {["JD", "SK", "ML", "AR"][i]}
                    </div>
                  )
                )}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-400 mt-1">
                  Trusted by <span className="text-white font-semibold">2,000+</span> support teams
                </p>
              </div>
            </div>
          </div>

          {/* Right: Live Ticket-Reply Preview */}
          <div className="relative animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-accent-500/10 blur-3xl rounded-3xl" />
            <div className="relative glass-strong rounded-2xl p-1 shadow-2xl">
              {/* Window header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Bot className="w-4 h-4 text-accent-400" />
                  PulseDesk AI Copilot
                </div>
              </div>

              {/* Tab switcher */}
              <div className="flex gap-1 p-3 border-b border-slate-700/50">
                {(Object.keys(ticketData) as TabKey[]).map((key) => {
                  const Icon = ticketData[key].icon;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeTab === key
                          ? "bg-brand-500/20 text-brand-400"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {ticketData[key].label}
                    </button>
                  );
                })}
              </div>

              {/* Ticket content */}
              <div className="p-5 space-y-4 min-h-[340px]">
                {/* Customer message */}
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {current.customer.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-white">{current.customer}</span>
                      <span className="text-xs text-slate-500">· 2m ago</span>
                    </div>
                    <div className="glass rounded-xl rounded-tl-none p-3 text-sm text-slate-300">
                      {current.message}
                    </div>
                  </div>
                </div>

                {/* AI Reply */}
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-brand-400">AI Copilot</span>
                      <span className="text-xs text-slate-500">· Drafting reply…</span>
                    </div>
                    <div className="glass rounded-xl rounded-tl-none p-3 text-sm text-slate-200 min-h-[80px]">
                      {typedReply}
                      {isTyping && (
                        <span className="inline-flex gap-1 ml-1 align-middle">
                          <span className="typing-dot w-1.5 h-1.5 rounded-full bg-accent-400 inline-block" />
                          <span className="typing-dot w-1.5 h-1.5 rounded-full bg-accent-400 inline-block" />
                          <span className="typing-dot w-1.5 h-1.5 rounded-full bg-accent-400 inline-block" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action bar */}
                {!isTyping && (
                  <div className="flex items-center gap-3 pt-2 animate-fade-in">
                    <button className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-brand-500 hover:to-brand-400 transition-all">
                      <Send className="w-4 h-4" />
                      Send Reply
                    </button>
                    <button className="flex items-center gap-2 glass text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-surface-2 transition-all">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      Approve & Send
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
