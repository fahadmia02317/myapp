"use client";

import { useState } from "react";
import { Check, ArrowRight, Sparkles } from "lucide-react";

type BillingCycle = "monthly" | "yearly";

interface Plan {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  cta: string;
  popular?: boolean;
}

const plans: Plan[] = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started with AI support.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    features: [
      "Up to 3 agents",
      "1,000 AI auto-drafts/mo",
      "Email & chat inbox",
      "Basic analytics",
      "5 integrations",
      "Community support",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Pro",
    description: "For growing teams that need advanced AI and automation.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      "Up to 15 agents",
      "Unlimited AI auto-drafts",
      "All channels (email, chat, phone, social)",
      "Sentiment routing",
      "Advanced analytics & dashboards",
      "SLA alerts & automation",
      "50+ integrations",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Custom solutions for large-scale support operations.",
    monthlyPrice: 99,
    yearlyPrice: 79,
    features: [
      "Unlimited agents",
      "Unlimited everything",
      "Custom AI model training",
      "Dedicated account manager",
      "Custom SLA policies",
      "SSO & SAML",
      "Audit logs & compliance",
      "24/7 dedicated support",
    ],
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-accent-500/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-accent-400" />
            <span className="text-sm text-slate-300">Simple, transparent pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Choose your <span className="text-gradient">perfect plan</span>
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium transition-colors ${billing === "monthly" ? "text-white" : "text-slate-500"}`}>
            Monthly
          </span>
          <button
            onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
            className="relative w-14 h-7 rounded-full bg-surface-2 border border-slate-700 transition-colors"
            aria-label="Toggle billing cycle"
          >
            <div
              className={`absolute top-1 w-5 h-5 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 transition-all duration-300 ${
                billing === "yearly" ? "left-8" : "left-1"
              }`}
            />
          </button>
          <span className={`text-sm font-medium transition-colors ${billing === "yearly" ? "text-white" : "text-slate-500"}`}>
            Yearly
          </span>
          <span className="text-xs bg-accent-500/10 text-accent-400 px-2 py-1 rounded-full font-medium">
            Save 20%
          </span>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "glass-strong border-2 border-brand-500/50 shadow-2xl shadow-brand-500/10"
                  : "glass hover:bg-surface-2"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-to-r from-brand-600 to-brand-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="mt-2 text-sm text-slate-400 min-h-[40px]">{plan.description}</p>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">
                  ${billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                <span className="text-slate-400 text-sm">/agent/mo</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {billing === "yearly" ? "Billed annually" : "Billed monthly"}
              </p>

              {/* CTA */}
              <a
                href="#"
                className={`mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white hover:from-brand-500 hover:to-brand-400 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40"
                    : "glass text-white hover:bg-surface-2"
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Features */}
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-brand-500/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-brand-400" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
