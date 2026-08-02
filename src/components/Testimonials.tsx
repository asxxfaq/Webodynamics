"use client";

import { Star, Quote, CheckCircle2 } from "lucide-react";

export default function Testimonials() {
  const testimonialsList = [
    {
      name: "Marcus Vance",
      role: "CEO & Co-Founder",
      company: "Nova AI Systems",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      quote:
        "Webodynamics transformed our platform entirely. Their Apple-inspired dark UI aesthetics and Next.js engineering increased our visitor conversion by over 300%. The team is exceptionally talented.",
      stars: 5,
      verifiedProject: "AI Analytics SaaS",
    },
    {
      name: "Elena Rostova",
      role: "Head of Marketing",
      company: "Velour Luxury Paris",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
      quote:
        "The attention to detail is staggering. The device mockups, micro-animations, and instant page speeds blew our stakeholders away. Worth every single dollar.",
      stars: 5,
      verifiedProject: "Luxury E-Commerce",
    },
    {
      name: "David Sterling",
      role: "Managing Director",
      company: "Apex Global Capital",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      quote:
        "Fast, transparent, and insanely good at UI design. They delivered our corporate site in under 3 weeks with 99/100 Google PageSpeed scores across mobile and desktop.",
      stars: 5,
      verifiedProject: "Fintech Platform",
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative bg-[#0B0F19]">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 radial-glow-blue blur-3xl pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#3B82F6] text-xs font-semibold uppercase tracking-widest mb-4">
            Client Feedback
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Trusted By <span className="text-gradient-cyan">Visionary Leaders</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Read how we helped ambitious companies elevate their brand and scale organic revenue.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsList.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel-interactive p-8 rounded-3xl relative flex flex-col justify-between group"
            >
              <div>
                {/* Quote Icon & Stars */}
                <div className="flex items-center justify-between mb-6">
                  <Quote className="w-8 h-8 text-[#3B82F6] opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(item.stars)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote text */}
                <p className="text-slate-200 text-sm leading-relaxed mb-8 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Project info */}
              <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border border-[#3B82F6]/50 shadow-md"
                  />
                  <div>
                    <div className="text-sm font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </div>

                <div className="hidden xs:flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
