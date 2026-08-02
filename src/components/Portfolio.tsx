"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Layers, Eye, X, Check, ArrowRight, Play, RefreshCw, Laptop, Smartphone } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  client: string;
  image: string;
  mobileImage: string;
  liveUrl: string;
  deviceType: "macbook" | "iphone";
  metrics: string;
  description: string;
  techStack: string[];
  features: string[];
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [livePreviewIds, setLivePreviewIds] = useState<Record<string, boolean>>({});
  const [modalMode, setModalMode] = useState<"iframe" | "desktop" | "mobile">("iframe");

  const categories = ["All", "E-Commerce", "SaaS", "Web Apps", "Portfolios"];

  const projects: Project[] = [
    {
      id: "multivendor-ecommerce",
      title: "Multi-Vendor E-Commerce Platform",
      category: "E-Commerce",
      client: "E-Commerce Platform",
      image: "/mockup_multivendor.png",
      mobileImage: "/mockup_multivendor_mobile.png",
      liveUrl: "https://multivendor-frontend-nine.vercel.app",
      deviceType: "macbook",
      metrics: "Multi-Vendor System | Vendor Dashboard",
      description:
        "Enterprise multi-vendor e-commerce platform with vendor portals, product inventory management, real-time analytics, and seamless multi-storefront checkout.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Redux", "Vercel"],
      features: [
        "Multi-Tenant Vendor Portals",
        "Unified Customer Cart & Checkout",
        "Admin Inventory & Sales Analytics",
        "Real-time Order Processing",
      ],
    },
    {
      id: "elaria-boutique",
      title: "Elaria Luxury Boutique",
      category: "E-Commerce",
      client: "Luxury Storefront UX",
      image: "/mockup_elaria.png",
      mobileImage: "/mockup_elaria_mobile.png",
      liveUrl: "https://elaria-ten.vercel.app",
      deviceType: "macbook",
      metrics: "Bespoke Boutique UX | High Conversion",
      description:
        "Ultra-luxury fashion & jewelry boutique storefront featuring high-end visuals, interactive lookbook grid, collection filters, and Instagram integration.",
      techStack: ["React", "CSS3 / Vanilla", "Framer Motion", "Stripe API"],
      features: [
        "Luxury Lookbook Grid Showcase",
        "Interactive Color & Size Selector",
        "Bespoke Shopping Cart System",
        "Instagram DM Checkout Flow",
      ],
    },
    {
      id: "vyaparify-suite",
      title: "Vyaparify Business Suite",
      category: "SaaS",
      client: "Enterprise SaaS Suite",
      image: "/mockup_vyaparify.png",
      mobileImage: "/mockup_vyaparify_mobile.png",
      liveUrl: "https://vyaparify-six.vercel.app",
      deviceType: "macbook",
      metrics: "All-in-One Business ERP | NFC Integration",
      description:
        "Comprehensive business growth and automation suite featuring digital business card creator, invoice generator, CRM, and customer engagement tools.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
      features: [
        "Smart Digital NFC Business Cards",
        "Instant PDF Invoice Builder",
        "Customer Relationship Hub",
        "Sales Growth & Analytics Suite",
      ],
    },
    {
      id: "portfolio-mlnt",
      title: "Developer & Agency Portfolio",
      category: "Portfolios",
      client: "Developer Studio",
      image: "/mockup_portfolio_mlnt.png",
      mobileImage: "/mockup_portfolio_mlnt_mobile.png",
      liveUrl: "https://portfolio-mlnt.vercel.app",
      deviceType: "macbook",
      metrics: "Futuristic Glassmorphism | Fast Core Vitals",
      description:
        "Modern agency and developer portfolio with dynamic glassmorphism UI, interactive project showcases, dark mode styling, and smooth scroll animations.",
      techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      features: [
        "Interactive Terminal View",
        "3D WebGL Canvas Visuals",
        "Dynamic Case Study Viewer",
        "Sub-Second Page Performance",
      ],
    },
    {
      id: "weatherpulse-app",
      title: "WeatherPulse Web App",
      category: "Web Apps",
      client: "Weather Telemetry App",
      image: "/mockup_weatherpulse.png",
      mobileImage: "/mockup_weatherpulse_mobile.png",
      liveUrl: "https://weather-app-ecru-six-50.vercel.app",
      deviceType: "iphone",
      metrics: "Live Radar Maps | Sub-second Telemetry",
      description:
        "Next-generation real-time weather web application featuring geolocation detection, hourly telemetry, dynamic weather backgrounds, and interactive graphs.",
      techStack: ["React", "OpenWeatherMap API", "Tailwind CSS", "Chart.js"],
      features: [
        "Real-time Geolocation Detection",
        "Interactive Radar Visualizer",
        "7-Day Detailed Forecast Telemetry",
        "Dynamic Atmospheric Backgrounds",
      ],
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const toggleLivePreview = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLivePreviewIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="portfolio" className="py-24 relative bg-[#0B0F19] overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] radial-glow-blue rounded-full blur-3xl pointer-events-none opacity-25" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/20 text-[#22D3EE] text-xs font-semibold uppercase tracking-widest mb-4">
            Live Showcase & Demos
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Crafted With <span className="text-gradient">Precision & Elegance</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Explore our live production web applications. Click interactive previews or launch full live apps.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-slate-950 shadow-lg shadow-[#3B82F6]/30"
                  : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map((project) => {
            const isLive = livePreviewIds[project.id];

            return (
              <div
                key={project.id}
                className="glass-panel-interactive p-6 sm:p-8 rounded-3xl group flex flex-col justify-between"
              >
                <div>
                  {/* Category & Metric Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-[#22D3EE]">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => toggleLivePreview(project.id, e)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1.5 ${
                          isLive
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-white/10 text-slate-300 hover:bg-white/20 border border-white/10"
                        }`}
                        title="Toggle Interactive Live Frame"
                      >
                        {isLive ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3 text-emerald-400" />}
                        <span>{isLive ? "Interactive" : "Live Frame"}</span>
                      </button>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-[#3B82F6]/20 hover:bg-[#3B82F6]/30 text-[#22D3EE] border border-[#3B82F6]/40 text-[11px] font-semibold transition-all flex items-center gap-1"
                        title="Open Live Website in New Tab"
                      >
                        <span>Launch</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Device Frame Display */}
                  <div
                    onClick={() => {
                      setSelectedProject(project);
                      setModalMode("iframe");
                    }}
                    className="cursor-pointer my-6 relative overflow-hidden group/device rounded-2xl"
                  >
                    {project.deviceType === "macbook" ? (
                      <div className="macbook-frame transition-transform duration-500 group-hover/device:scale-[1.01]">
                        <div className="macbook-camera" />
                        <div className="macbook-screen relative">
                          {isLive ? (
                            <iframe
                              src={project.liveUrl}
                              title={project.title}
                              className="w-full h-full border-0 bg-white"
                              loading="lazy"
                            />
                          ) : (
                            <Image
                              src={project.image}
                              alt={project.title}
                              width={800}
                              height={500}
                              className="w-full h-full object-cover object-top"
                            />
                          )}
                          {/* Hover Overlay */}
                          {!isLive && (
                            <div className="absolute inset-0 bg-[#0B0F19]/60 opacity-0 group-hover/device:opacity-100 backdrop-blur-xs transition-opacity flex items-center justify-center gap-2">
                              <span className="px-5 py-2.5 rounded-full bg-[#3B82F6] text-white text-xs font-bold flex items-center gap-2 shadow-xl">
                                <Eye className="w-4 h-4" /> Interactive Live Case Study
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="macbook-base">
                          <div className="macbook-notch" />
                        </div>
                      </div>
                    ) : (
                      <div className="iphone-frame max-w-[260px] mx-auto transition-transform duration-500 group-hover/device:scale-[1.01]">
                        <div className="iphone-island">
                          <div className="iphone-lens" />
                        </div>
                        <div className="iphone-screen relative">
                          {isLive ? (
                            <iframe
                              src={project.liveUrl}
                              title={project.title}
                              className="w-full h-full border-0 bg-white"
                              loading="lazy"
                            />
                          ) : (
                            <Image
                              src={project.mobileImage || project.image}
                              alt={project.title}
                              width={320}
                              height={680}
                              className="w-full h-full object-cover object-top"
                            />
                          )}
                          {!isLive && (
                            <div className="absolute inset-0 bg-[#0B0F19]/60 opacity-0 group-hover/device:opacity-100 backdrop-blur-xs transition-opacity flex items-center justify-center">
                              <span className="px-4 py-2 rounded-full bg-[#3B82F6] text-white text-xs font-bold flex items-center gap-1.5 shadow-xl">
                                <Eye className="w-3.5 h-3.5" /> View Mobile App
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {project.metrics}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[11px] font-mono text-slate-400 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedProject(project);
                      setModalMode("iframe");
                    }}
                    className="flex-1 py-3 rounded-2xl bg-white/[0.04] hover:bg-[#3B82F6] text-slate-200 hover:text-white border border-white/10 text-xs font-semibold transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>View Demo Details</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-2xl bg-[#3B82F6]/15 hover:bg-[#3B82F6] text-[#22D3EE] hover:text-white border border-[#3B82F6]/30 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Modal with Live Index View */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl animate-fade-in">
          <div className="glass-panel max-w-5xl w-full rounded-3xl p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto border border-white/20 shadow-2xl flex flex-col">
            {/* Modal Top Control Bar */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#3B82F6]/20 border border-[#3B82F6]/30 text-[#22D3EE] text-xs font-mono">
                  {selectedProject.client} • {selectedProject.category}
                </span>
                <span className="hidden sm:inline-block text-xs font-semibold text-emerald-400">
                  ● Live App Online
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Switch modal view mode */}
                <div className="flex items-center bg-white/10 rounded-lg p-0.5 text-xs">
                  <button
                    onClick={() => setModalMode("iframe")}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                      modalMode === "iframe"
                        ? "bg-[#3B82F6] text-white shadow"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Live Preview
                  </button>
                  <button
                    onClick={() => setModalMode("desktop")}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
                      modalMode === "desktop"
                        ? "bg-[#3B82F6] text-white shadow"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Laptop className="w-3 h-3" />
                    <span>Desktop</span>
                  </button>
                  <button
                    onClick={() => setModalMode("mobile")}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
                      modalMode === "mobile"
                        ? "bg-[#3B82F6] text-white shadow"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Smartphone className="w-3 h-3" />
                    <span>Mobile</span>
                  </button>
                </div>

                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-[#3B82F6]/20 hover:bg-[#3B82F6] text-[#22D3EE] hover:text-white transition-colors"
                  title="Open Live Site in New Window"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Title */}
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
              {selectedProject.title}
            </h3>

            {/* Live Interactive Index Viewer Frame or Image */}
            <div className="relative rounded-2xl overflow-hidden mb-6 border border-white/15 bg-slate-950 min-h-[380px] sm:min-h-[460px] flex flex-col">
              {/* Browser Address Bar Header */}
              <div className="bg-[#1E293B] px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex-1 max-w-xl mx-auto bg-[#0F172A] px-3 py-1 rounded-md border border-white/10 text-slate-300 text-center font-mono text-[11px] truncate flex items-center justify-center gap-2">
                  <span className="text-emerald-400">https://</span>
                  <span>{selectedProject.liveUrl.replace("https://", "")}</span>
                </div>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#22D3EE] font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Open ↗</span>
                </a>
              </div>

              {/* Viewer Body */}
              <div className="flex-1 relative w-full h-[360px] sm:h-[450px] overflow-y-auto bg-slate-900 flex items-center justify-center p-4">
                {modalMode === "iframe" ? (
                  <iframe
                    src={selectedProject.liveUrl}
                    title={selectedProject.title}
                    className="w-full h-full border-0 bg-white"
                    loading="eager"
                  />
                ) : modalMode === "desktop" ? (
                  <Image
                    src={selectedProject.image}
                    alt={`${selectedProject.title} Desktop Screenshot`}
                    width={1200}
                    height={750}
                    className="w-full h-full object-cover object-top rounded-xl border border-white/10"
                  />
                ) : (
                  <div className="iphone-frame max-w-[260px] h-full my-auto">
                    <div className="iphone-island">
                      <div className="iphone-lens" />
                    </div>
                    <div className="iphone-screen">
                      <Image
                        src={selectedProject.mobileImage}
                        alt={`${selectedProject.title} Mobile Screenshot`}
                        width={320}
                        height={680}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Description & Impact */}
            <div className="mb-6">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Project Overview
              </h4>
              <p className="text-slate-200 text-sm leading-relaxed mb-4">
                {selectedProject.description}
              </p>
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm font-medium flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Performance & Metrics: {selectedProject.metrics}</span>
              </div>
            </div>

            {/* Key Deliverables */}
            <div className="mb-8">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Key Deliverables & Stack
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.features.map((feat, fIdx) => (
                  <div
                    key={fIdx}
                    className="flex items-center gap-2 text-xs text-slate-300 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                  >
                    <Layers className="w-4 h-4 text-[#22D3EE] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-slate-950 text-xs font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Launch Live Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors text-center"
                >
                  Request Similar System
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

