"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, CheckCircle, Terminal as TerminalIcon, GitBranch, Server, Settings, Check } from "lucide-react";

interface LogLine {
  text: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: string;
}

const pipelineSteps = [
  { id: 1, label: "Git Push", desc: "Commit pushed to repository" },
  { id: 2, label: "Container Build", desc: "Build & push MLOps Docker image" },
  { id: 3, label: "ArgoCD Sync", desc: "GitOps manifest reconcile" },
  { id: 4, label: "K8s Rollout", desc: "Canary deployment in production" },
];

export default function GitOpsSimulator() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [commitHash, setCommitHash] = useState("f6d8a2c");
  const [version, setVersion] = useState("1.0.0");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const addLog = (text: string, type: "info" | "success" | "warning" | "error" = "info") => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, { text, type, timestamp: time }]);
  };

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const runPipeline = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(1);
    setLogs([]);

    // Step 1: Git Push
    addLog(`[SYSTEM] Starting GitOps pipeline for commit #${commitHash}`, "info");
    addLog(`[GIT] Local modifications detected. Preparing push...`, "info");
    await delay(1200);
    addLog(`[GIT] Successfully pushed branch 'main' to origin/main.`, "success");
    addLog(`[GIT] Triggered webhook for ArgoCD & Google Cloud Build.`, "info");

    // Step 2: Container Build
    setCurrentStep(2);
    addLog(`[BUILD] Cloud Build instance #3842 initiated.`, "info");
    addLog(`[BUILD] Pulling base image: node:20-alpine`, "info");
    await delay(1000);
    addLog(`[BUILD] Running linter and code-quality checks...`, "info");
    addLog(`[BUILD] ESLint passed. TypeScript check passed.`, "success");
    await delay(1000);
    addLog(`[BUILD] Compiling application bundle (Next.js Standalone)...`, "info");
    addLog(`[BUILD] Building Docker image: gcr.io/tensure-prod/platform-app:v${version}`, "info");
    await delay(1200);
    addLog(`[BUILD] Image pushed to Google Artifact Registry.`, "success");
    addLog(`[BUILD] MLOps GPU test pass. Spanner integration: 100% verified.`, "success");

    // Step 3: ArgoCD Sync
    setCurrentStep(3);
    addLog(`[GITOPS] ArgoCD repository sync initialized.`, "info");
    addLog(`[GITOPS] Target state in git: infra/deployment.yaml v${version}`, "info");
    addLog(`[GITOPS] Cluster state: infra/deployment.yaml v0.9.8`, "warning");
    addLog(`[GITOPS] Sync Status: OutOfSync. Initiating automated auto-heal...`, "warning");
    await delay(1400);
    addLog(`[GITOPS] Applying manifests to Kubernetes cluster...`, "info");
    addLog(`[GITOPS] Manifest reconcile completed successfully.`, "success");

    // Step 4: K8s Rollout
    setCurrentStep(4);
    addLog(`[K8S] ReplicaSet tensure-app-v${version} scaling up to 3 replicas.`, "info");
    addLog(`[K8S] Pod 'tensure-app-v${version}-xyz1' running health checks...`, "info");
    await delay(1000);
    addLog(`[K8S] Health checks: [GET /healthz] returned 200 OK.`, "success");
    addLog(`[K8S] Traffic routing: 50% canary traffic migrated.`, "info");
    await delay(1000);
    addLog(`[K8S] Traffic routing: 100% traffic migrated to v${version}.`, "success");
    addLog(`[K8S] Terminating legacy ReplicaSet tensure-app-v0.9.8.`, "info");
    await delay(800);
    addLog(`[SYSTEM] Pipeline run succeeded. Cluster is Healthy and Synced!`, "success");
    setCurrentStep(5);
    setIsRunning(false);
  };

  const resetPipeline = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setLogs([]);
    // Generate new random commit
    const randomHash = Math.random().toString(36).substring(2, 9);
    setCommitHash(randomHash);
    const verParts = version.split(".");
    const nextVer = `${verParts[0]}.${verParts[1]}.${parseInt(verParts[2]) + 1}`;
    setVersion(nextVer);
  };

  const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  return (
    <div className="w-full rounded-3xl border border-card-border bg-card-bg p-6 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-card-border pb-5 mb-6">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <TerminalIcon className="h-5 w-5 text-accent animate-pulse" />
            Interactive GitOps Simulator
          </h3>
          <p className="text-xs text-muted mt-1">
            See how Tensure translates Git pushes into zero-downtime, fully secure production releases.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runPipeline}
            disabled={isRunning || currentStep === 5}
            className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-background transition-all shadow-md active:scale-95 cursor-pointer ${
              isRunning || currentStep === 5
                ? "bg-muted text-gray-500 opacity-50 cursor-not-allowed"
                : "bg-primary hover:bg-primary-hover shadow-primary/20"
            }`}
          >
            <Play className="h-3.5 w-3.5 fill-current" /> Deploy Commit
          </button>
          
          <button
            onClick={resetPipeline}
            disabled={isRunning}
            className={`flex items-center gap-1.5 rounded-full border border-card-border bg-white/[0.03] px-4 py-2.5 text-xs font-bold text-foreground transition-all hover:bg-white/[0.08] active:scale-95 cursor-pointer ${
              isRunning ? "opacity-40 cursor-not-allowed" : ""
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" /> Next Commit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Code Config / Editor Pane (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl border border-card-border bg-black/40 p-4 h-full">
            <div className="flex items-center justify-between border-b border-card-border pb-3 mb-3">
              <span className="text-[11px] font-semibold text-muted uppercase tracking-wider flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5 text-primary" /> Repository Configuration
              </span>
              <span className="text-[10px] bg-white/[0.05] border border-card-border px-2 py-0.5 rounded-md text-foreground font-mono">
                main
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <label className="text-[10px] text-muted block mb-1">Target Version</label>
                <div className="flex items-center gap-2 rounded-lg bg-black/40 border border-card-border p-2">
                  <Settings className="h-3.5 w-3.5 text-accent" />
                  <span className="text-foreground font-semibold">v{version}</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-muted block mb-1">Commit Manifest</label>
                <div className="rounded-lg bg-black/60 p-3 border border-card-border text-[11px] leading-relaxed text-zinc-300">
                  <div className="text-zinc-500"># kubernetes/deploy.yaml</div>
                  <div><span className="text-pink-400">apiVersion</span>: apps/v1</div>
                  <div><span className="text-pink-400">kind</span>: Deployment</div>
                  <div><span className="text-pink-400">metadata</span>:</div>
                  <div>&nbsp;&nbsp;<span className="text-pink-400">name</span>: tensure-broker</div>
                  <div><span className="text-pink-400">spec</span>:</div>
                  <div>&nbsp;&nbsp;<span className="text-pink-400">replicas</span>: <span className="text-accent">3</span></div>
                  <div>&nbsp;&nbsp;<span className="text-pink-400">template</span>:</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">spec</span>:</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">containers</span>:</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- <span className="text-pink-400">name</span>: main</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">image</span>: gcr.io/tensure-prod/platform-app:<span className="text-primary">v{version}</span></div>
                </div>
              </div>

              <div className="rounded-xl bg-primary/10 border border-primary/20 p-3 flex items-start gap-2.5">
                <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <p className="text-[10px] leading-normal text-foreground/80 font-sans">
                  <strong>Platform Engineering:</strong> Tensure packages developer tools into self-service guardrails so engineers can commit confidently and scale safely.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Live Pipeline Flow Pane (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-4 justify-between">
          <div className="rounded-2xl border border-card-border bg-black/40 p-4 h-full flex flex-col">
            <span className="text-[11px] font-semibold text-muted uppercase tracking-wider border-b border-card-border pb-3 mb-4 flex items-center gap-1.5">
              <Server className="h-3.5 w-3.5 text-accent" /> Orchestration Pipeline
            </span>

            <div className="flex-1 flex flex-col justify-around py-2 gap-4">
              {pipelineSteps.map((step) => {
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;

                return (
                  <div key={step.id} className="relative flex items-center gap-4">
                    {/* Pipeline vertical connecting line */}
                    {step.id < 4 && (
                      <div className={`absolute left-5 top-10 w-0.5 h-10 -z-10 transition-colors duration-500 ${
                        isCompleted ? "bg-primary" : "bg-card-border"
                      }`} />
                    )}

                    {/* Step Icon */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 shadow-md ${
                        isCompleted
                          ? "bg-primary border-primary text-background shadow-primary/20"
                          : isActive
                          ? "bg-accent border-accent text-background animate-pulse shadow-accent/20"
                          : "bg-background border-card-border text-muted"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5 font-bold" />
                      ) : (
                        <span className="text-xs font-bold">{step.id}</span>
                      )}
                    </div>

                    {/* Step Details */}
                    <div>
                      <h4 className={`text-xs font-bold leading-none ${
                        isActive ? "text-accent" : isCompleted ? "text-primary" : "text-muted"
                      }`}>
                        {step.label}
                      </h4>
                      <p className="text-[10px] text-muted mt-1 leading-tight">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Terminal Logging Pane (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl border border-card-border bg-black/75 p-4 flex flex-col h-[350px]">
            <div className="flex items-center justify-between border-b border-card-border pb-3 mb-3">
              <span className="text-[11px] font-semibold text-muted uppercase tracking-wider flex items-center gap-1.5">
                <TerminalIcon className="h-3.5 w-3.5 text-pink-400" /> Live Deployment Terminal
              </span>
              <span className="h-2 w-2 rounded-full bg-green-500 animate-ping" />
            </div>

            {/* Logs Area */}
            <div className="flex-1 overflow-y-auto space-y-2.5 font-mono text-[10px] pr-1 scrollbar-thin">
              <AnimatePresence>
                {logs.length === 0 ? (
                  <div className="text-zinc-600 italic h-full flex flex-col items-center justify-center text-center gap-2">
                    <TerminalIcon className="h-8 w-8 text-zinc-700 opacity-60 animate-bounce" />
                    <span>Waiting for Git commit trigger...</span>
                  </div>
                ) : (
                  logs.map((log, index) => {
                    const typeColors = {
                      info: "text-zinc-400",
                      success: "text-green-400 font-medium",
                      warning: "text-amber-400 font-medium",
                      error: "text-red-400 font-bold",
                    };

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.15 }}
                        className={`leading-normal ${typeColors[log.type]}`}
                      >
                        <span className="text-zinc-600 mr-1.5">[{log.timestamp}]</span>
                        {log.text}
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
              <div ref={terminalEndRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
