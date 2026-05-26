"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Check, Sparkles } from "lucide-react";

interface ThemeOption {
  id: string;
  name: string;
  className: string;
  primaryColor: string;
  accentColor: string;
  indicator: string;
  description: string;
}

const themes: ThemeOption[] = [
  {
    id: "tensure",
    name: "Deep Slate",
    className: "theme-tensure",
    primaryColor: "rgb(59, 130, 246)",
    accentColor: "rgb(0, 242, 254)",
    indicator: "bg-blue-500",
    description: "Tensure standard professional blue and gray",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    className: "theme-cyberpunk",
    primaryColor: "rgb(236, 72, 153)",
    accentColor: "rgb(0, 255, 255)",
    indicator: "bg-pink-500",
    description: "Vibrant neon pink, cyan and pitch black",
  },
  {
    id: "emerald",
    name: "Emerald Forest",
    className: "theme-emerald",
    primaryColor: "rgb(16, 185, 129)",
    accentColor: "rgb(245, 158, 11)",
    indicator: "bg-emerald-500",
    description: "Deep forest green paired with warm gold",
  },
  {
    id: "sunset",
    name: "Sunset Amber",
    className: "theme-sunset",
    primaryColor: "rgb(245, 158, 11)",
    accentColor: "rgb(239, 68, 68)",
    indicator: "bg-amber-500",
    description: "Warm charcoal, orange and fire crimson",
  },
  {
    id: "velvet",
    name: "Royal Velvet",
    className: "theme-velvet",
    primaryColor: "rgb(139, 92, 246)",
    accentColor: "rgb(99, 102, 241)",
    indicator: "bg-violet-500",
    description: "Sophisticated deep indigo and royal purple",
  },
];

interface ThemeSwitcherProps {
  currentTheme: string;
  onThemeChange: (themeClass: string) => void;
}

export default function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const activeTheme = themes.find((t) => t.className === currentTheme) || themes[0];

  return (
    <div className="relative z-50">
      {/* Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-card-border bg-card-bg px-4 py-2 text-sm font-medium backdrop-blur-md transition-all hover:bg-opacity-80 active:scale-95 cursor-pointer shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Palette className="h-4 w-4 text-primary animate-pulse" />
        <span className="hidden sm:inline font-sans text-foreground">Theme:</span>
        <span className="text-primary font-semibold flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${activeTheme.indicator} ring-2 ring-background`} />
          {activeTheme.name}
        </span>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click outside overlay */}
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute right-0 mt-3 w-72 rounded-2xl border border-card-border bg-card-bg p-3 shadow-2xl backdrop-blur-xl z-50 overflow-hidden"
            >
              <div className="mb-2.5 px-2 py-1 flex items-center justify-between border-b border-card-border pb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-accent" /> Customize Identity
                </span>
                <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full font-bold">
                  5 Modes
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                {themes.map((theme) => {
                  const isSelected = theme.className === currentTheme;
                  return (
                    <motion.button
                      key={theme.id}
                      onClick={() => {
                        onThemeChange(theme.className);
                        setIsOpen(false);
                      }}
                      className={`group flex items-start gap-3 rounded-xl p-2.5 text-left transition-all hover:bg-white/[0.04] cursor-pointer ${
                        isSelected ? "bg-white/[0.03]" : ""
                      }`}
                      whileHover={{ x: 4 }}
                    >
                      {/* Color Preview Badge */}
                      <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background border border-card-border overflow-hidden">
                        <div
                          className="absolute top-0 left-0 w-1/2 h-full"
                          style={{ backgroundColor: theme.primaryColor }}
                        />
                        <div
                          className="absolute top-0 right-0 w-1/2 h-full"
                          style={{ backgroundColor: theme.accentColor }}
                        />
                        {isSelected && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <Check className="h-4 w-4 text-white font-bold" />
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-semibold leading-none ${
                            isSelected ? "text-primary font-bold" : "text-foreground group-hover:text-primary"
                          }`}>
                            {theme.name}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-tight text-muted line-clamp-1 group-hover:text-foreground/80 transition-colors">
                          {theme.description}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
