"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How does the AI auto-draft feature work?",
    answer: "PulseDesk uses advanced NLP models trained on your historical tickets, knowledge base, and brand guidelines. When a new ticket arrives, the AI instantly generates a context-aware reply that your agents can review, edit, and send with one click. The more you use it, the smarter it gets.",
  },
  {
    question: "Can I use PulseDesk with my existing tools?",
    answer: "Absolutely! PulseDesk integrates with 50+ tools including Slack, Salesforce, HubSpot, Shopify, Zendesk, Intercom, Jira, and more. Most integrations are 1-click setup with zero configuration required. We also offer a REST API for custom integrations.",
  },
  {
    question: "Is my customer data secure?",
    answer: "Security is our top priority. PulseDesk is SOC 2 Type II certified, GDPR compliant, and uses end-to-end encryption for all data. We offer SSO/SAML on Enterprise plans, audit logs, and role-based access controls. Your data is never used to train models for other customers.",
  },
  {
    question: "What channels does PulseDesk support?",
    answer: "PulseDesk supports email, live chat, phone (VoIP), social media (Twitter, Facebook, Instagram), WhatsApp, and SMS — all unified in a single inbox. Your agents can switch between channels seamlessly without losing context.",
  },
  {
    question: "Can I change or cancel my plan anytime?",
    answer: "Yes! You can upgrade, downgrade, or cancel your plan at any time directly from your dashboard. Changes take effect immediately, and we'll prorate any billing differences. There are no long-term contracts or cancellation fees on Starter and Pro plans.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-accent-400" />
            <span className="text-sm text-slate-300">Got questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Frequently asked <span className="text-gradient">questions</span>
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Everything you need to know about PulseDesk. Can't find an answer?{" "}
            <a href="#" className="text-brand-400 hover:text-brand-300 underline underline-offset-4">
              Talk to our team
            </a>
            .
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "bg-surface-2" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className={`text-base font-semibold transition-colors ${isOpen ? "text-white" : "text-slate-300"}`}>
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isOpen ? "bg-brand-500/20 rotate-180" : "bg-slate-800/50"
                  }`}>
                    <ChevronDown className={`w-4 h-4 transition-colors ${isOpen ? "text-brand-400" : "text-slate-400"}`} />
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
