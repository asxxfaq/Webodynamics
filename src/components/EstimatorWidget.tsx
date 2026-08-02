"use client";

import { useState } from "react";
import { Calculator, Check, ArrowRight, Sparkles, Clock, DollarSign } from "lucide-react";

export default function EstimatorWidget() {
  const [siteType, setSiteType] = useState<string>("Corporate Website");
  const [pageRange, setPageRange] = useState<string>("4-8 Pages");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "Custom Glassmorphism UI",
    "Speed & Core Web Vitals",
  ]);

  const siteTypes = [
    { name: "High-Conversion Landing", base: 2500, time: "1 Week" },
    { name: "Creative Portfolio", base: 2600, time: "1 Week" },
    { name: "Corporate Website", base: 3000, time: "1-2 Weeks" },
    { name: "Complete Redesign", base: 3200, time: "1-2 Weeks" },
    { name: "E-commerce Storefront", base: 3500, time: "2-3 Weeks" },
  ];

  const pageOptions = [
    { label: "1-3 Pages", multiplier: 1.0 },
    { label: "4-8 Pages", multiplier: 1.06 },
    { label: "9-15 Pages", multiplier: 1.10 },
    { label: "15+ Custom", multiplier: 1.12 },
  ];

  const featureOptions = [
    { name: "Custom Glassmorphism UI", price: 100 },
    { name: "Speed & Core Web Vitals", price: 100 },
    { name: "Headless CMS Integration", price: 150 },
    { name: "Advanced Motion & FX", price: 150 },
    { name: "Multi-Currency Checkout", price: 200 },
    { name: "Technical SEO Engineering", price: 100 },
  ];

  const toggleFeature = (name: string) => {
    if (selectedFeatures.includes(name)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== name));
    } else {
      setSelectedFeatures([...selectedFeatures, name]);
    }
  };

  // Calculation bounded strictly within $2,500 to $4,000
  const currentTypeObj = siteTypes.find((t) => t.name === siteType) || siteTypes[0];
  const currentPageObj = pageOptions.find((p) => p.label === pageRange) || pageOptions[1];

  const featuresAddonCost = selectedFeatures.reduce((acc, featName) => {
    const fObj = featureOptions.find((f) => f.name === featName);
    return acc + (fObj ? fObj.price : 0);
  }, 0);

  const rawTotal = Math.round(currentTypeObj.base * currentPageObj.multiplier + featuresAddonCost);
  const estimatedTotal = Math.min(4000, Math.max(2500, rawTotal));

  return (
    <section id="estimator" className="py-20 relative bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/15 relative overflow-hidden">
          {/* Subtle Accent Flare */}
          <div className="absolute top-0 right-0 w-96 h-96 radial-glow-cyan blur-3xl pointer-events-none opacity-20" />

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#22D3EE] text-xs font-semibold uppercase tracking-widest mb-3">
              <Calculator className="w-3.5 h-3.5" /> Project Calculator
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Estimate Your <span className="text-gradient">Project Investment</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Fixed startup packages transparently priced between <strong className="text-white">₹2,500 – ₹4,000</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Options Configuration */}
            <div className="lg:col-span-8 space-y-8">
              {/* 1. Website Type */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-3">
                  1. Select Website Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {siteTypes.map((type) => (
                    <button
                      key={type.name}
                      onClick={() => setSiteType(type.name)}
                      className={`p-3.5 rounded-2xl text-left text-xs font-semibold transition-all ${
                        siteType === type.name
                          ? "bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30 border border-[#3B82F6]"
                          : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/10"
                      }`}
                    >
                      {type.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Scale / Page Count */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-3">
                  2. Project Scope / Page Count
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {pageOptions.map((page) => (
                    <button
                      key={page.label}
                      onClick={() => setPageRange(page.label)}
                      className={`p-3 rounded-xl text-center text-xs font-semibold transition-all ${
                        pageRange === page.label
                          ? "bg-[#22D3EE] text-slate-950 shadow-md font-bold"
                          : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/10"
                      }`}
                    >
                      {page.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Add-on Features */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-3">
                  3. Tailored Features & Add-ons
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featureOptions.map((feat) => {
                    const isChecked = selectedFeatures.includes(feat.name);
                    return (
                      <button
                        key={feat.name}
                        onClick={() => toggleFeature(feat.name)}
                        className={`p-3 rounded-xl text-left text-xs font-medium flex items-center justify-between transition-all ${
                          isChecked
                            ? "bg-white/[0.08] border border-[#3B82F6] text-white"
                            : "bg-white/[0.03] border border-white/[0.06] text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              isChecked
                                ? "bg-[#3B82F6] border-[#3B82F6] text-white"
                                : "border-slate-600"
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" />}
                          </span>
                          {feat.name}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          +₹{feat.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Estimated Total Display Box */}
            <div className="lg:col-span-4 bg-gradient-to-b from-[#111827] to-[#0F172A] border border-white/15 p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                    Est. Investment
                  </span>
                  <Sparkles className="w-4 h-4 text-[#22D3EE]" />
                </div>

                <div className="mb-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-white flex items-baseline gap-1">
                    <span className="text-[#22D3EE] font-serif">₹</span>
                    <span>{estimatedTotal.toLocaleString()}</span>
                    <span className="text-xs font-normal text-slate-400">INR</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Fixed rate within ₹2,500 – ₹4,000 package tier
                  </p>
                </div>

                <div className="space-y-3 mb-8 text-xs text-slate-300">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#3B82F6]" /> Estimated Delivery:
                    </span>
                    <span className="font-mono font-semibold text-white">
                      {currentTypeObj.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Milestone Plan:
                    </span>
                    <span className="font-mono font-semibold text-emerald-400">
                      50% Start / 50% Launch
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={`#contact?scope=${encodeURIComponent(
                  `${siteType} (${pageRange}) - Est: ₹${estimatedTotal}`
                )}`}
                className="w-full py-3.5 rounded-2xl text-xs font-bold text-white glow-button flex items-center justify-center gap-2"
              >
                <span>Lock In This Scope</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
