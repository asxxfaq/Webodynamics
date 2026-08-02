"use client";

import {
  Globe,
  ShoppingCart,
  Zap,
  Briefcase,
  RefreshCw,
  Search,
  Wrench,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      id: "business",
      title: "Business Websites",
      icon: Globe,
      description:
        "High-conversion, corporate websites tailored to elevate your brand presence, generate inbound leads, and establish authority.",
      tags: ["Custom Design", "CMS Integration", "Lead Gen", "Fast Load"],
      highlight: "Popular Choice",
    },
    {
      id: "ecommerce",
      title: "E-commerce Stores",
      icon: ShoppingCart,
      description:
        "Custom online storefronts engineered for fast checkout, seamless payment gateways, product inventory management, and higher sales.",
      tags: ["Shopify / Custom", "Payment Gateways", "Cart Analytics", "High Conversion"],
      highlight: "High ROI",
    },
    {
      id: "landing",
      title: "Landing Pages",
      icon: Zap,
      description:
        "Ultra-focused, high-converting single-page experience designed specifically for ad campaigns, product launches, and SaaS waitlists.",
      tags: ["A/B Testing Ready", "Copy Optimization", "Micro-Animations", "CTA Focused"],
    },
    {
      id: "portfolio",
      title: "Portfolio Websites",
      icon: Briefcase,
      description:
        "Interactive, visual portfolio websites built for agency executives, creators, architects, and artists to showcase work with elegance.",
      tags: ["Visual Storytelling", "Interactive Galleries", "Custom FX", "Mobile Perfect"],
    },
    {
      id: "redesign",
      title: "Website Redesign",
      icon: RefreshCw,
      description:
        "Transform outdated legacy websites into modern, sleek digital powerhouses with upgraded tech stack, UI/UX, and mobile performance.",
      tags: ["UX Revamp", "Speed Upgrade", "Modern Tech Stack", "Zero Downtime"],
    },
    {
      id: "seo",
      title: "SEO Optimization",
      icon: Search,
      description:
        "Technical and content SEO engineering to boost your search rank, organic traffic, speed score, and Google Core Web Vitals.",
      tags: ["Schema Markup", "Technical Audit", "Speed Optimization", "Keyword Strategy"],
    },
    {
      id: "maintenance",
      title: "Website Maintenance",
      icon: Wrench,
      description:
        "24/7 peace of mind with continuous security updates, cloud backups, performance monitoring, content tweaks, and dedicated support.",
      tags: ["24/7 Uptime Check", "Security Patches", "Cloud Backups", "Monthly Reports"],
    },
  ];

  return (
    <section id="services" className="py-24 relative bg-[#0B0F19]">
      {/* Background Accent Lights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 radial-glow-blue rounded-full blur-3xl pointer-events-none opacity-30" />
      <div className="absolute bottom-10 right-0 w-96 h-96 radial-glow-cyan rounded-full blur-3xl pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#22D3EE] text-xs font-semibold uppercase tracking-widest mb-4">
            Our Expertise
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Services Built For <span className="text-gradient-cyan">Scalable Growth</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From bespoke corporate websites to complex web applications, we combine technical excellence with luxury design aesthetics.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`group glass-panel-interactive p-8 rounded-3xl relative flex flex-col justify-between ${
                  index === 0 ? "lg:col-span-1 ring-1 ring-[#3B82F6]/40" : ""
                }`}
              >
                {/* Highlight Badge if exists */}
                {service.highlight && (
                  <span className="absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-slate-950">
                    {service.highlight}
                  </span>
                )}

                <div>
                  {/* Service Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#22D3EE] group-hover:bg-[#3B82F6] group-hover:text-white group-hover:border-[#3B82F6] transition-all duration-300 mb-6 shadow-inner">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#22D3EE] transition-colors flex items-center justify-between">
                    <span>{service.title}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-[#22D3EE]" />
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-slate-300 flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#22D3EE]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Link */}
                <a
                  href={`#contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#3B82F6] group-hover:text-[#22D3EE] transition-colors pt-4 border-t border-white/[0.06]"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
