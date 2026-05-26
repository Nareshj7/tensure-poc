"use client";

import React from "react";
import { ShieldCheck, CloudLightning, Award, Check } from "lucide-react";

export default function Stats() {
  const credentials = [
    {
      icon: <Award className="h-6 w-6 text-primary" />,
      title: "Google Cloud Premier Partner",
      sub: "North America Top 3%",
      desc: "Recognized as a premier implementation specialist, specifically preferred for Google Cloud Spanner platform scale architecture and enterprise IDP rollouts.",
    },
    {
      icon: <CloudLightning className="h-6 w-6 text-accent" />,
      title: "AWS Select Tier Partner",
      sub: "AWS Platform Specialist",
      desc: "Delivering fully secure, GitOps-compliant deployments utilizing Amazon EKS, automated pipelines, and highly available multi-region compute infrastructure.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-400" />,
      title: "Platform Engineering Institute",
      sub: "Certified Methodologies",
      desc: "Our delivery teams operate under certified methodologies to design platforms built for scale, standardization, and automated security controls.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Dynamic badges row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {credentials.map((cred, idx) => (
          <div
            key={idx}
            className="group relative rounded-3xl border border-card-border bg-card-bg p-6 transition-all hover:bg-white/[0.03] hover:border-card-border/80 shadow-xl backdrop-blur-xl flex flex-col justify-between"
          >
            {/* Top icon and titles */}
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.02] border border-card-border mb-4 group-hover:scale-110 transition-transform duration-300">
                {cred.icon}
              </div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <h4 className="text-sm font-bold text-foreground leading-snug">
                  {cred.title}
                </h4>
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-accent">
                {cred.sub}
              </span>
              <p className="text-xs text-muted leading-relaxed mt-3">
                {cred.desc}
              </p>
            </div>

            {/* Verification tick */}
            <div className="flex items-center gap-1.5 border-t border-card-border pt-4 mt-5 text-[10px] font-semibold text-muted">
              <Check className="h-3.5 w-3.5 text-primary" /> Verified Partner Credentials
            </div>
          </div>
        ))}
      </div>

      {/* Quick stats board */}
      <div className="rounded-3xl border border-card-border bg-black/30 p-8 shadow-2xl backdrop-blur-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <span className="block text-3xl font-extrabold text-primary tracking-tight md:text-4xl">
              Top 3%
            </span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted mt-1">
              Google North America
            </span>
          </div>
          <div>
            <span className="block text-3xl font-extrabold text-accent tracking-tight md:text-4xl">
              90%
            </span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted mt-1">
              Dev Onboarding Boost
            </span>
          </div>
          <div>
            <span className="block text-3xl font-extrabold text-emerald-400 tracking-tight md:text-4xl">
              100%
            </span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted mt-1">
              GitOps Audit Parity
            </span>
          </div>
          <div>
            <span className="block text-3xl font-extrabold text-pink-400 tracking-tight md:text-4xl">
              24/7
            </span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted mt-1">
              Embedded SRE Slack SLA
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
