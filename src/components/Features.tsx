"use client";

import {
  Bot, Inbox, Brain, BarChart3, BellRing, Plug,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  span?: string;
}

const features: Feature[] = [
  {
    icon: Bot,
    title: "AI Auto-Drafts",
    description: "Generate perfect, context-aware replies in seconds. Our AI learns from your past tickets and brand voice to draft responses your team can approve in one click.",
    gradient: "from-brand-500 to-brand-700",
    span: "lg:col-span-2",
  },
  {
    icon: Inbox,
    title: "Multi-Channel Inbox",
    description: "Email, chat, social, and phone — all in one unified inbox.",
    gradient: "from-accent-500 to-blue-600",
  },
  {
    icon: Brain,
    title: "Sentiment Routing",
    description: "Automatically detect frustrated customers and route them to your best agents instantly.",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track CSAT, response times, and agent performance with beautiful, live dashboards.",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    icon: BellRing,
    title: "SLA Alerts",
    description: "Never miss a deadline. Get proactive alerts before SLA breaches happen.",
    gradient: "from-orange-500 to-red-600",
  },
  {
    icon: Plug,
    title: "1-Click Integrations",
    description: "Connect Slack, Salesforce, HubSpot, Shopify, and 50+ tools in seconds. Zero config needed.",
    gradient: "from-indigo-500 to-violet-600",
    span: "lg:col-span-2",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-brand-500/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
            <span className="text-sm text-slate-300">Everything you need</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            A complete support toolkit,
            <br />
            <span className="text-gradient">supercharged by AI</span>
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            From auto-drafting replies to predictive analytics, PulseDesk handles the heavy lifting
            so your team can focus on what matters — your customers.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`group relative glass rounded-2xl p-6 hover:bg-surface-2 transition-all duration-300 hover:-translate-y-1 ${
                  feature.span || ""
                }`}
              >
                {/* Hover glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
