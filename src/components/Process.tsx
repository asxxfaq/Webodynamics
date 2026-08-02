"use client";

import { useState } from "react";
import { Compass, Palette, Code, Rocket, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      number: "01",
      title: "Discover",
      subtitle: "Strategy & UX Research",
      icon: Compass,
      duration: "Week 1",
      description:
        "We analyze your business goals, target audience, brand identity, and competitor landscapes to map out a winning digital strategy.",
      deliverables: [
        "In-depth Discovery Workshop",
        "Competitor & Market Benchmark",
        "Information Architecture & Sitemap",
        "UX Wireframes & Strategy Roadmap",
      ],
    },
    {
      number: "02",
      title: "Design",
      subtitle: "Apple-Inspired UI Design",
      icon: Palette,
      duration: "Week 2",
      description:
        "We craft high-fidelity luxury UI designs, design tokens, interactive prototypes, micro-animations, and visual components.",
      deliverables: [
        "Figma Interactive Prototype",
        "Custom Design System & UI Kit",
        "Responsive Mobile & Desktop Layouts",
        "Client Design Review & Sign-Off",
      ],
    },
    {
      number: "03",
      title: "Develop",
      subtitle: "Next.js Web Engineering",
      icon: Code,
      duration: "Weeks 3-4",
      description:
        "We code your website using Next.js, React, Tailwind CSS, clean architecture, and smooth motion frameworks with zero compromises.",
      deliverables: [
        "Clean Modular Codebase",
        "CMS / Backend Integration",
        "Core Web Vitals Optimization",
        "Automated Testing & Security Checks",
      ],
    },
    {
      number: "04",
      title: "Launch",
      subtitle: "Deployment & QA Testing",
      icon: Rocket,
      duration: "Week 5",
      description:
        "We perform multi-browser QA testing, domain SSL setup, SEO meta audits, and seamlessly deploy your site to high-speed Vercel Edge CDN.",
      deliverables: [
        "Vercel Edge Global Deployment",
        "Custom Domain & SSL Setup",
        "Full Technical SEO Audit",
        "Team Training & Handoff Docs",
      ],
    },
    {
      number: "05",
      title: "Grow",
      subtitle: "Optimization & Scaling",
      icon: TrendingUp,
      duration: "Ongoing",
      description:
        "Post-launch continuous optimization, A/B testing, speed monitoring, and priority technical support to maximize business conversion.",
      deliverables: [
        "Monthly Speed & Security Reports",
        "Continuous Conversion Rate Tuning",
        "Content & Feature Additions",
        "24/7 Priority Support Desk",
      ],
    },
  ];

  return (
    <section id="process" className="py-24 relative bg-[#0B0F19] overflow-hidden">
      {/* Background Accent Grid */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-glow-blue blur-3xl pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/20 text-[#22D3EE] text-xs font-semibold uppercase tracking-widest mb-4">
            Methodology
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Our Proven <span className="text-gradient">5-Step Process</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From initial concept to global launch, a seamless journey engineered for clarity and results.
          </p>
        </div>

        {/* Timeline Header Steps Selector */}
        <div className="hidden lg:grid grid-cols-5 gap-4 mb-12 relative">
          {/* Connector Glow Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3B82F6] via-[#22D3EE] to-[#8B5CF6] -z-10 transform -translate-y-1/2 opacity-40" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`glass-panel p-5 rounded-2xl text-left transition-all duration-300 relative ${
                  isActive
                    ? "border-[#3B82F6] shadow-xl shadow-[#3B82F6]/20 bg-[#1E293B]/80 transform -translate-y-2"
                    : "hover:border-white/20 opacity-80 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-bold ${isActive ? "text-[#22D3EE]" : "text-slate-500"}`}>
                    {step.number}
                  </span>
                  <div className={`p-2 rounded-xl ${isActive ? "bg-[#3B82F6] text-white" : "bg-white/5 text-slate-400"}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-base font-bold text-white mb-1">{step.title}</div>
                <div className="text-[11px] text-slate-400 font-mono">{step.duration}</div>
              </button>
            );
          })}
        </div>

        {/* Detailed Active Step Focus Card */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/15 shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Number & Big Title */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl font-black text-[#22D3EE] font-mono">
                  {steps[activeStep].number}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-slate-300">
                  {steps[activeStep].duration}
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {steps[activeStep].title}
              </h3>
              <p className="text-base font-semibold text-[#3B82F6] mb-4">
                {steps[activeStep].subtitle}
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {steps[activeStep].description}
              </p>

              {/* Step Navigation buttons for mobile/desktop */}
              <div className="flex items-center gap-3">
                <button
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10"
                >
                  Previous
                </button>
                <button
                  disabled={activeStep === steps.length - 1}
                  onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                  className="px-4 py-2 rounded-xl bg-[#3B82F6] text-xs font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#2563EB] flex items-center gap-1"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Deliverables Checklist */}
            <div className="lg:col-span-7 bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8 rounded-2xl">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
                <span>Phase Deliverables</span>
              </h4>
              <div className="space-y-4">
                {steps[activeStep].deliverables.map((del, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-3 text-slate-200 text-sm">
                    <div className="p-1 rounded-md bg-[#22D3EE]/20 text-[#22D3EE] mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
