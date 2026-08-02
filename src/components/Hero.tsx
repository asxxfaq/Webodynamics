"use client";

import Image from "next/image";
import { ArrowRight, Sparkles, Code2, Zap, ShieldCheck, Play, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-grid-pattern">
      {/* Background Radial Glow Spotlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-glow-blue rounded-full pointer-events-none blur-3xl opacity-70" />
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] radial-glow-cyan rounded-full pointer-events-none blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Glowing Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-8 shadow-inner hover:border-[#3B82F6]/50 transition-colors">
            <span className="flex h-2 w-2 rounded-full bg-[#22D3EE] animate-ping" />
            <Sparkles className="w-4 h-4 text-[#22D3EE]" />
            <span className="text-xs sm:text-sm font-medium text-slate-300">
              Next-Gen Digital Agency & High-Conversion Web Engineering
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white">
            We Build Modern <br className="hidden sm:block" />
            <span className="text-gradient">Digital Experiences</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            Fast, responsive websites that help businesses grow, build trust, and convert visitors into customers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white glow-button flex items-center justify-center gap-3 group"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#portfolio"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 text-[#22D3EE] fill-[#22D3EE]" />
              <span>View Our Work</span>
            </a>
          </div>

          {/* Trust Metrics Pill Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-400 font-medium mb-16">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#22D3EE]" />
              <span>Lightning Fast Performance</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-700 hidden sm:block" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
              <span>Enterprise Security</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-700 hidden sm:block" />
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#22D3EE]" />
              <span>Production Ready Architecture</span>
            </div>
          </div>
        </div>

        {/* Dual Device Mockup Stage (MacBook + Floating iPhone) */}
        <div className="relative mt-8 max-w-5xl mx-auto">
          {/* Background Ambient Glow Behind Mockups */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6]/20 via-[#22D3EE]/20 to-[#8B5CF6]/20 blur-3xl -z-10 rounded-3xl transform scale-90" />

          {/* Floating Technology Badges */}
          <div className="hidden lg:flex absolute -left-8 top-12 glass-panel px-4 py-3 rounded-2xl items-center gap-3 animate-float z-20 border border-white/10 shadow-2xl">
            <div className="p-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6]">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Next.js & React</div>
              <div className="text-[10px] text-slate-400">Sub-second Load Times</div>
            </div>
          </div>

          <div className="hidden lg:flex absolute -right-8 bottom-16 glass-panel px-4 py-3 rounded-2xl items-center gap-3 animate-float-delayed z-20 border border-white/10 shadow-2xl">
            <div className="p-2 rounded-xl bg-[#22D3EE]/20 text-[#22D3EE]">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">99/100 Lighthouse</div>
              <div className="text-[10px] text-slate-400">SEO & Core Web Vitals</div>
            </div>
          </div>

          {/* Main MacBook Pro Frame */}
          <div className="macbook-frame mx-auto max-w-4xl">
            <div className="macbook-camera" />
            <div className="macbook-screen">
              <Image
                src="/mockup_multivendor.png"
                alt="Webodynamics Digital Platform Showcase"
                width={1200}
                height={750}
                className="w-full h-full object-cover object-top"
                priority
              />
              {/* Screen Reflection Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
            </div>
            <div className="macbook-base">
              <div className="macbook-notch" />
            </div>
          </div>

          {/* Overlay Floating iPhone Frame */}
          <div className="absolute -bottom-6 right-2 sm:right-10 w-36 sm:w-48 iphone-frame z-30 transform rotate-3 hover:rotate-0 transition-transform duration-500 hidden xs:block">
            <div className="iphone-island">
              <div className="iphone-lens" />
            </div>
            <div className="iphone-screen">
              <Image
                src="/mockup_weatherpulse_mobile.png"
                alt="Mobile Web dynamics Application Showcase"
                width={360}
                height={780}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
