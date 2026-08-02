"use client";

import Image from "next/image";
import { ArrowUp, Sparkles, Send, Globe } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080B12] border-t border-white/10 pt-16 pb-12 relative z-10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-[#3B82F6] to-[#22D3EE] p-[1px]">
                <div className="w-full h-full bg-[#0B0F19] rounded-[11px] flex items-center justify-center">
                  <Image
                    src="/logo.png"
                    alt="Webodynamics Logo"
                    width={24}
                    height={24}
                    className="object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <Sparkles className="w-4 h-4 text-[#22D3EE]" />
                </div>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Webodynamics
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              High-performance web agency engineering modern digital experiences with Apple-inspired minimalism and Vercel-level speed.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Subscribe to Tech & Design Insights
              </div>
              <div className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder="enter@your-email.com"
                  className="px-4 py-2.5 rounded-xl glass-input text-xs w-full"
                />
                <button
                  aria-label="Subscribe"
                  className="p-2.5 rounded-xl bg-[#3B82F6] text-white hover:bg-[#2563EB] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Business Websites
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  E-commerce Stores
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Landing Pages
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Portfolio Websites
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Website Redesign
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  SEO & Speed Optimization
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Portfolio Work
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Webodynamics
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Our Methodology
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-white transition-colors">
                  Project Cost Calculator
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Live Showcase
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Social */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
              Connect With Us
            </h4>
            <div className="flex flex-wrap gap-3 mb-6">
              {/* X / Twitter */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#3B82F6] text-slate-300 hover:text-white transition-colors"
                aria-label="X / Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#3B82F6] text-slate-300 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#3B82F6] text-slate-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              {/* Dribbble / Globe */}
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#3B82F6] text-slate-300 hover:text-white transition-colors"
                aria-label="Web Network"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
            <div className="text-xs text-slate-500">
              Available for global contracts & custom engineering.
            </div>
          </div>
        </div>

        {/* Bottom Line & Scroll to Top */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © {new Date().getFullYear()} Webodynamics Agency. All rights reserved. Built with Next.js & React.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
