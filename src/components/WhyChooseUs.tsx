"use client";

import { Zap, Smartphone, Search, Lock, Palette, Headphones, TrendingUp, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Zap,
      title: "Fast Performance",
      metric: "99/100",
      metricLabel: "Lighthouse Score",
      description:
        "Sub-second page rendering engineered with Next.js App Router, edge caching, and image optimization for peak Google PageSpeed.",
      highlight: "Speed Engine",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      metric: "100%",
      metricLabel: "Fluid Responsive",
      description:
        "Pixel-perfect display on every screen size—from iPhone displays to 4K ultra-wide monitors, ensuring zero visual layout shifts.",
      highlight: "Adaptive UI",
    },
    {
      icon: Search,
      title: "SEO Ready",
      metric: "3x",
      metricLabel: "Organic Traffic Growth",
      description:
        "Built-in technical SEO, automatic schema markup, structured meta tags, and fast Core Web Vitals to rank high on search engines.",
      highlight: "Search Authority",
    },
    {
      icon: Lock,
      title: "Secure & Scalable",
      metric: "99.99%",
      metricLabel: "Enterprise Uptime",
      description:
        "Hardened security infrastructure, AES-256 SSL encryption, DDoS mitigation, and modular architecture ready for scale.",
      highlight: "Bank-Grade Tech",
    },
    {
      icon: Palette,
      title: "Premium UI/UX",
      metric: "Apple Quality",
      metricLabel: "Craftsmanship",
      description:
        "Clean typography, custom glassmorphism, soft gradients, and subtle micro-animations that make your brand stand out from competitors.",
      highlight: "Bespoke Design",
    },
    {
      icon: Headphones,
      title: "Ongoing Support",
      metric: "24/7",
      metricLabel: "Priority Response",
      description:
        "Dedicated web engineers providing continuous monitoring, security updates, feature additions, and proactive performance tuning.",
      highlight: "Always On",
    },
  ];

  return (
    <section id="why-us" className="py-24 relative bg-[#0B0F19]">
      {/* Glow Orbs */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 radial-glow-cyan blur-3xl pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#3B82F6] text-xs font-semibold uppercase tracking-widest mb-4">
            The Webodynamics Standard
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Why Choose <span className="text-gradient">Webodynamics</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            We build digital experiences that combine cutting-edge technology with high-conversion aesthetics.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-panel-interactive p-8 rounded-3xl relative overflow-hidden group flex flex-col justify-between"
              >
                {/* Subtle Card Background Glow */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#3B82F6]/10 rounded-full blur-2xl group-hover:bg-[#22D3EE]/20 transition-all" />

                <div>
                  {/* Top Badge & Metric */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#22D3EE] group-hover:scale-110 group-hover:bg-[#3B82F6] group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-white/[0.05] text-[#22D3EE] border border-white/10">
                      {item.highlight}
                    </span>
                  </div>

                  {/* Title & Metric Highlight Box */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#22D3EE] transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#3B82F6]">
                        {item.metric}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {item.metricLabel}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Verification Check */}
                <div className="flex items-center gap-2 pt-4 border-t border-white/[0.06] text-xs font-semibold text-slate-400">
                  <CheckCircle className="w-4 h-4 text-[#22D3EE]" />
                  <span>Guaranteed in every deliverable</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
