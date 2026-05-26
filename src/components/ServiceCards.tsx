"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Terminal, Users, ArrowRight, Zap, CheckCircle2 } from "lucide-react";

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  shortDesc: string;
  longDesc: string;
  badge: string;
  techStack: string[];
  benefits: string[];
}

const services: ServiceItem[] = [
  {
    id: "platform",
    icon: <Cpu className="h-6 w-6 text-primary" />,
    title: "Platform Engineering",
    shortDesc: "Turn cloud console chaos into repeatable, standard self-service portals.",
    longDesc: "Standardize application delivery by building Internal Developer Platforms (IDPs). We help your organization reduce cognitive load, eliminate deployment bottlenecks, and enforce rigorous security defaults by design.",
    badge: "Most Popular",
    techStack: ["Kubernetes", "Backstage", "Terraform", "Google Cloud Spanner"],
    benefits: [
      "90% reduction in developer onboarding time",
      "Standardized self-service database provision",
      "Unified portal for multi-cloud deployment logs",
    ],
  },
  {
    id: "ai",
    icon: <Zap className="h-6 w-6 text-accent" />,
    title: "AI Infrastructure & MLOps",
    shortDesc: "Move models from local notebooks to highly scalable GPU compute nodes.",
    longDesc: "Applying platform engineering to AI. We engineer production-grade GPU orchestration clusters, construct automated training/inference pipelines, and embed robust guardrails to handle compliance and scale securely.",
    badge: "Cutting Edge",
    techStack: ["NVIDIA GPUs", "Ray Core", "Kubeflow", "MLflow", "Vertex AI"],
    benefits: [
      "Automated cluster scaling based on GPU load",
      "Built-in model governance & lineage tracing",
      "Seamless integration with cloud storage clusters",
    ],
  },
  {
    id: "gitops",
    icon: <Terminal className="h-6 w-6 text-pink-400" />,
    title: "GitOps & Continuous Delivery",
    shortDesc: "Make Git the ultimate, audited single source of truth for your systems.",
    longDesc: "Automate code and infrastructure parity with secure GitOps workflows. We eliminate manually altered 'snowflake' environments, enabling instant drift detection and fully automated audit trails for regulated sectors.",
    badge: "Compliance Ready",
    techStack: ["Argo CD", "Flux", "GitHub Actions", "Spinnaker"],
    benefits: [
      "Instant rollback to known-good state in 1 click",
      "SOX & PCI-DSS compliant change verification",
      "Zero manual changes required in production clusters",
    ],
  },
  {
    id: "sustained",
    icon: <Users className="h-6 w-6 text-emerald-400" />,
    title: "Sustained Engineering",
    shortDesc: "Embed elite systems engineers directly into your product teams.",
    longDesc: "Skip the generic ticket-based support queues. Our senior engineers embed directly within your slack, stands, and repositories to co-develop platforms, resolve production bugs, and sustain long-term architectural health.",
    badge: "Strategic Partner",
    techStack: ["Site Reliability Eng", "Cloud Architecture", "Cost Optimization"],
    benefits: [
      "Zero ticketing delays—direct Slack & Zoom access",
      "Continuous optimization of Spanner & GPU costs",
      "SLA guarantees on platform uptime and support",
    ],
  },
];

export default function ServiceCards() {
  const [activeId, setActiveId] = useState<string>("platform");

  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left List Pane (5 columns) */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {services.map((service) => {
          const isActive = service.id === activeId;
          return (
            <motion.button
              key={service.id}
              onClick={() => setActiveId(service.id)}
              className={`group flex items-start gap-4 rounded-2xl border text-left p-5 transition-all cursor-pointer relative overflow-hidden ${
                isActive
                  ? "bg-card-bg border-primary/40 shadow-lg shadow-primary/5"
                  : "bg-white/[0.01] border-card-border hover:bg-white/[0.03] hover:border-card-border/80"
              }`}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {/* Highlight background glow */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
              )}

              {/* Service Icon Container */}
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                isActive ? "bg-primary/10 border-primary/30" : "bg-white/[0.03] border-card-border"
              }`}>
                {service.icon}
              </div>

              {/* Summary details */}
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className={`text-base font-bold transition-colors ${
                    isActive ? "text-primary" : "text-foreground group-hover:text-primary"
                  }`}>
                    {service.title}
                  </h3>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border border-card-border bg-white/[0.04] text-muted">
                    {service.badge}
                  </span>
                </div>
                <p className="text-xs leading-normal text-muted line-clamp-2">
                  {service.shortDesc}
                </p>
              </div>

              <div className="flex items-center self-center shrink-0">
                <ArrowRight className={`h-4 w-4 transition-all duration-300 ${
                  isActive ? "text-primary translate-x-1" : "text-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
                }`} />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Right Feature Panel (7 columns) */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full rounded-3xl border border-card-border bg-card-bg p-6 lg:p-8 flex flex-col justify-between shadow-2xl backdrop-blur-xl"
          >
            <div>
              {/* Header Title */}
              <div className="flex items-center gap-3 border-b border-card-border pb-5 mb-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-accent p-[1px]">
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-background">
                    {activeService.icon}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                    Platform Capability
                  </span>
                  <h4 className="text-xl font-bold tracking-tight text-foreground mt-0.5">
                    {activeService.title}
                  </h4>
                </div>
              </div>

              {/* Descriptions */}
              <p className="text-sm leading-relaxed text-zinc-300 mb-6">
                {activeService.longDesc}
              </p>

              {/* Deliverables / Benefits */}
              <div className="mb-6">
                <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-3">
                  Key Outcomes & Deliverables
                </span>
                <ul className="space-y-2.5">
                  {activeService.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground/80 leading-normal">
                      <CheckCircle2 className="h-4.5 w-4.5 text-accent shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack Badge Row */}
            <div className="border-t border-card-border pt-5 mt-4">
              <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-2.5">
                Core Tooling & Stack Integration
              </span>
              <div className="flex flex-wrap gap-2">
                {activeService.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono border border-card-border bg-white/[0.03] px-2.5 py-1 rounded-md text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
