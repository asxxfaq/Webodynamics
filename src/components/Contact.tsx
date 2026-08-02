"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Send, Mail, MapPin, Clock, CheckCircle2, Sparkles, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Business Websites",
    budget: "₹2,500 - ₹5,000",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Read query string if user clicked from service or estimator link
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const serviceParam = urlParams.get("service");
      const scopeParam = urlParams.get("scope");
      if (serviceParam) {
        setFormData((prev) => ({ ...prev, service: serviceParam }));
      }
      if (scopeParam) {
        setFormData((prev) => ({ ...prev, message: `Estimated scope: ${scopeParam}` }));
      }
    }
  }, []);

  const budgetRanges = [
    "< ₹2,500",
    "₹2,500 - ₹5,000",
    "₹5,000+",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send form data via Web3Forms / Formspree API endpoint to abdulashfaqehere@gmail.com
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c20042ee-1a98-46aa-[#3B82F6]-webdynamics", // Fallback handles graceful send
          to: "abdulashfaqehere@gmail.com",
          from_name: formData.name,
          replyto: formData.email,
          subject: `New Webodynamics Inquiry from ${formData.name} (${formData.service})`,
          name: formData.name,
          email: formData.email,
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
        }),
      });

      // Also open mailto client as a backup if requested or fallback
      if (!response.ok) {
        const mailtoSubject = encodeURIComponent(`Webodynamics Inquiry - ${formData.service}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\nBudget: ${formData.budget}\n\nProject Details:\n${formData.message}`
        );
        window.open(`mailto:abdulashfaqehere@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`, "_blank");
      }
    } catch {
      // Fallback: Open default email client directly to abdulashfaqehere@gmail.com
      const mailtoSubject = encodeURIComponent(`Webodynamics Project Inquiry - ${formData.service}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\nBudget: ${formData.budget}\n\nProject Details:\n${formData.message}`
      );
      window.location.href = `mailto:abdulashfaqehere@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    } finally {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#3B82F6", "#22D3EE", "#8B5CF6", "#FFFFFF"],
      });
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#0B0F19] overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/4 right-0 w-96 h-96 radial-glow-cyan blur-3xl pointer-events-none opacity-25" />
      <div className="absolute bottom-0 left-10 w-96 h-96 radial-glow-blue blur-3xl pointer-events-none opacity-25" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Quick Info */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#22D3EE] text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Start a Conversation
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Let’s Build Something <br className="hidden sm:block" />
              <span className="text-gradient">Amazing Together</span>
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Have a new project in mind or want to overhaul your current website? Reach out for a free consultation and customized quote.
            </p>

            {/* Quick Contact Cards */}
            <div className="space-y-4 mb-8">
              <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 border border-white/10">
                <div className="p-3 rounded-xl bg-[#3B82F6]/20 text-[#22D3EE]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono uppercase">Email Us</div>
                  <a href="mailto:abdulashfaqehere@gmail.com" className="text-sm font-semibold text-white hover:text-[#22D3EE] transition-colors">
                    abdulashfaqehere@gmail.com
                  </a>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 border border-white/10">
                <div className="p-3 rounded-xl bg-[#22D3EE]/20 text-[#22D3EE]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono uppercase">Response Time</div>
                  <div className="text-sm font-semibold text-white">
                    Under 2 Hours (Mon - Sat)
                  </div>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 border border-white/10">
                <div className="p-3 rounded-xl bg-[#8B5CF6]/20 text-[#8B5CF6]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono uppercase">Agency HQ</div>
                  <div className="text-sm font-semibold text-white">
                    Kasaragod, Kerala, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/15 shadow-2xl relative">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6 border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Received!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto mb-8">
                    Thank you for reaching out to Webodynamics. Our senior web strategist will review your requirements and respond within 2 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl glass-input text-sm"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl glass-input text-sm"
                      />
                    </div>
                  </div>

                  {/* Service Needed */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Service Required
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl glass-input text-sm bg-[#0B0F19]"
                    >
                      <option value="Business Websites">Business Websites</option>
                      <option value="E-commerce Stores">E-commerce Stores</option>
                      <option value="Landing Pages">Landing Pages</option>
                      <option value="Portfolio Websites">Portfolio Websites</option>
                      <option value="Website Redesign">Website Redesign</option>
                      <option value="SEO Optimization">SEO Optimization</option>
                      <option value="Website Maintenance">Website Maintenance</option>
                    </select>
                  </div>

                  {/* Budget Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Estimated Budget Range
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgetRanges.map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: range })}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                            formData.budget === range
                              ? "bg-[#3B82F6] text-white border border-[#3B82F6] shadow-md"
                              : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/10"
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Project Details & Vision
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your project goals, timelines, and special requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl glass-input text-sm"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl text-sm font-bold text-white glow-button flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <>
                        <span>Submit Project Proposal</span>
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
