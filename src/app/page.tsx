"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Mail, Send, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import TechGridBackground from "@/components/TechGridBackground";
import ServiceCards from "@/components/ServiceCards";
import GitOpsSimulator from "@/components/GitOpsSimulator";
import Stats from "@/components/Stats";
import ThemeDock from "@/components/ThemeDock";

const quickThemes = [
  { id: "tensure", name: "Deep Slate", className: "theme-tensure", dotColor: "bg-blue-500" },
  { id: "cyberpunk", name: "Cyberpunk", className: "theme-cyberpunk", dotColor: "bg-pink-500" },
  { id: "emerald", name: "Emerald Forest", className: "theme-emerald", dotColor: "bg-emerald-500" },
  { id: "sunset", name: "Sunset Amber", className: "theme-sunset", dotColor: "bg-amber-500" },
  { id: "velvet", name: "Royal Velvet", className: "theme-velvet", dotColor: "bg-violet-500" },
];

export default function Home() {
  const [currentTheme, setCurrentTheme] = useState("theme-sunset");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("platform");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load preferred theme from localStorage on client-side mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("tensure-theme");
    if (savedTheme) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Scroll to top on page load
  useEffect(() => {
    // Clear any hash to avoid auto-scroll to sections
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync theme changes with the HTML root tag and save to localStorage
  useEffect(() => {
    const themeClasses = ["theme-tensure", "theme-cyberpunk", "theme-emerald", "theme-sunset", "theme-velvet"];
    document.documentElement.classList.remove(...themeClasses);
    document.documentElement.classList.add(currentTheme);
    localStorage.setItem("tensure-theme", currentTheme);
  }, [currentTheme]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setFormSubmitted(true);
    setEmail("");
  };

  return (
    < div className="relative min-h-screen flex flex-col overflow-x-hidden" >
      {/* Dynamic Animated Tech Grid Canvas in the background */}
      < TechGridBackground />
      {/* Glassmorphism Sticky Navbar */}
      < Navbar currentTheme={currentTheme} onThemeChange={setCurrentTheme} />

      {/* Floating macOS-style theme dock at the bottom right */}
      < ThemeDock currentTheme={currentTheme} onThemeChange={setCurrentTheme} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-8 py-12 space-y-36 relative z-10">

        {/* Section 1: HERO */}
        <section className="relative pt-12 pb-8 md:pt-20 flex flex-col items-center text-center">
          {/* Theme-Reactive Glow Backdrop */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[700px] h-[400px] md:h-[700px] rounded-full bg-[radial-gradient(circle_at_center,var(--color-glow),transparent_65%)] blur-3xl -z-10 opacity-75 transition-all duration-700" />

          {/* Super Heading / Intro badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-card-border bg-card-bg px-4.5 py-2.5 text-sm font-bold text-primary mb-8 shadow-md"
          >
            <Sparkles className="h-4 w-4 text-accent animate-pulse" />
            <span className="text-foreground/80 font-sans tracking-wide">
              North America Top 3% Google Premier Partner
            </span>
          </motion.div>

          {/* Majestic Hero Title (Slightly larger, extremely wow) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-foreground leading-[1.05] max-w-5xl font-sans"
          >
            Console Chaos to Repeatable,{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient font-black">
              Self-Service Platforms
            </span>
          </motion.h1>

          {/* Sleek Subtitle (Slightly larger, highly legible) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 max-w-3xl text-lg sm:text-xl md:text-2xl leading-relaxed text-muted font-sans font-medium"
          >
            We design, build, and sustain Internal Developer Platforms (IDPs) and MLOps compute clusters so engineering teams can scale safely, standardize deployments, and eliminate release bottlenecks.
          </motion.p>

          {/* Inline Theme Selection Trial (Satisfies: "Choose wherever they want") */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-card-border/50 bg-card-bg/40 px-6 py-4 backdrop-blur-md"
          >
            <span className="text-[11px] font-bold text-muted uppercase tracking-widest flex items-center gap-1.5">
              💡 Click to try another color identity:
            </span>
            <div className="flex flex-wrap justify-center gap-3">
              {quickThemes.map((qt) => {
                const isSelected = qt.className === currentTheme;
                return (
                  <button
                    key={qt.id}
                    onClick={() => setCurrentTheme(qt.className)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${isSelected
                      ? "bg-primary border-primary text-background shadow-md shadow-primary/20 scale-105"
                      : "bg-white/[0.02] border-card-border hover:bg-white/[0.06] text-foreground"
                      }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${qt.dotColor}`} />
                    {qt.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full justify-center px-4"
          >
            <a
              href="#simulator"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-hover px-7.5 py-4 text-base font-bold text-background transition-all shadow-lg shadow-primary/20 active:scale-95 cursor-pointer"
            >
              Test GitOps Simulator <ArrowRight className="h-4.5 w-4.5" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-card-border bg-white/[0.02] hover:bg-white/[0.07] px-7.5 py-4 text-base font-bold text-foreground transition-all active:scale-95 cursor-pointer"
            >
              Explore Capabilities
            </a>
          </motion.div>
        </section>

        {/* Section 2: Partner credentials & Stats */}
        <section id="credentials" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
              Enterprise Credentials
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mt-2">
              Top Tier Cloud & Architecture Partnerships
            </h2>
            <p className="text-sm md:text-base text-muted mt-3 max-w-2xl mx-auto leading-relaxed">
              Regulated sectors rely on Tensure to navigate compliance structures like PCI-DSS, SOX, and FedRAMP from day one.
            </p>
          </div>

          <Stats />
        </section>

        {/* Section 3: Core Capability Cards */}
        <section id="services" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
              Core Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mt-2">
              Engineered for Velocity & Compliance
            </h2>
            <p className="text-sm md:text-base text-muted mt-3 max-w-2xl mx-auto leading-relaxed">
              Discover how our platform specialties streamline delivery and standardize cloud and AI computing.
            </p>
          </div>

          <ServiceCards />
        </section>

        {/* Section 4: Interactive GitOps Simulator */}
        <section id="simulator" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
              Interactive Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mt-2">
              Platform Engineering in Action
            </h2>
            <p className="text-sm md:text-base text-muted mt-3 max-w-2xl mx-auto leading-relaxed">
              Trigger a commit and watch Tensure’s automated pipeline push containers, run validation logs, sync states, and deploy zero-downtime rollouts.
            </p>
          </div>

          <GitOpsSimulator />
        </section>

        {/* Section 5: Glassmorphism Contact / Connect */}
        <section id="contact" className="scroll-mt-24 max-w-3xl mx-auto">
          <div className="rounded-3xl border border-card-border bg-card-bg p-8 md:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            {/* Ambient accent background glow */}
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[radial-gradient(circle_at_center,var(--color-glow),transparent_65%)] blur-2xl -z-10 opacity-50" />

            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
                Connect With An Expert
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-2">
                Evolve Your Developer Platform
              </h2>
              <p className="text-sm text-muted mt-3 leading-relaxed">
                Embedding with client engineering teams to build standard, high-performing developer paths is Tensure’s hallmark.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-xs font-bold text-muted uppercase tracking-wider block mb-3">
                  Select Core Platform Focus
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: "platform", label: "Platform Eng." },
                    { id: "ai", label: "AI MLOps" },
                    { id: "gitops", label: "GitOps Sync" },
                    { id: "sustained", label: "Sustained" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInterest(opt.id)}
                      className={`text-xs sm:text-sm py-3 px-4 rounded-xl border text-center font-semibold transition-all cursor-pointer ${interest === opt.id
                        ? "bg-primary border-primary text-background font-bold shadow-md shadow-primary/10"
                        : "bg-white/[0.02] border-card-border text-foreground hover:bg-white/[0.05]"
                        }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-muted uppercase tracking-wider block mb-2.5">
                  Your Work Email
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-card-border bg-black/35 py-3.5 pl-12 pr-4 text-sm text-foreground placeholder-zinc-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all font-sans"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting || formSubmitted}
                  className={`w-full flex items-center justify-center gap-2 rounded-xl py-3.5 px-6 text-sm font-bold text-background transition-all shadow-lg cursor-pointer ${formSubmitted
                    ? "bg-green-500 hover:bg-green-600 shadow-green-500/10"
                    : "bg-primary hover:bg-primary-hover shadow-primary/10 active:scale-99"
                    }`}
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-background border-t-transparent" />
                  ) : formSubmitted ? (
                    <>
                      <Check className="h-5 w-5 font-bold" /> Submission Received
                    </>
                  ) : (
                    <>
                      Connect with Tensure <Send className="h-3.5 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-card-border bg-black/40 py-12 mt-20 relative z-10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {/* Branding logo */}
          <div className="flex items-center gap-2">
            {/* <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-accent p-[1px]">
              <div className="flex h-full w-full items-center justify-center rounded-lg bg-background">
                <Layers className="h-4.5 w-4.5 text-primary" />
              </div>
            </div> */}
            <img src="/tensure-light.svg" alt="Tensure Logo" className="h-40 w-40 object-contain" />
          </div>

          {/* Copyright text */}
          <span className="text-xs text-muted font-sans font-medium">
            &copy; {new Date().getFullYear()} Tensure. All rights reserved. Platform Engineering Institute Certified.
          </span>

          {/* Right badge */}
          <div className="flex items-center gap-2 text-xs font-semibold text-muted">
            <ShieldCheck className="h-4.5 w-4.5 text-accent" /> Compliant & Secure Defaults
          </div>
        </div>
      </footer>
    </div >
  );
}
