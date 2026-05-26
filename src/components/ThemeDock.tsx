"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ThemeOption {
  id: string;
  name: string;
  className: string;
  color: string;
  description: string;
}

const themes: ThemeOption[] = [
  {
    id: "tensure",
    name: "Deep Slate",
    className: "theme-tensure",
    color: "bg-blue-500 shadow-blue-500/50",
    description: "Slate & Blue",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    className: "theme-cyberpunk",
    color: "bg-pink-500 shadow-pink-500/50",
    description: "Pink & Cyan",
  },
  {
    id: "emerald",
    name: "Emerald Forest",
    className: "theme-emerald",
    color: "bg-emerald-500 shadow-emerald-500/50",
    description: "Green & Gold",
  },
  {
    id: "sunset",
    name: "Sunset Amber",
    className: "theme-sunset",
    color: "bg-amber-500 shadow-amber-500/50",
    description: "Charcoal & Orange",
  },
  {
    id: "velvet",
    name: "Royal Velvet",
    className: "theme-velvet",
    color: "bg-violet-500 shadow-violet-500/50",
    description: "Indigo & Purple",
  },
];

interface ThemeDockProps {
  currentTheme: string;
  onThemeChange: (themeClass: string) => void;
}

export default function ThemeDock({ currentTheme, onThemeChange }: ThemeDockProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3.5 rounded-full border border-card-border bg-card-bg/85 px-4.5 py-3.5 shadow-2xl backdrop-blur-xl"
      >
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-accent" /> Skin:
        </span>

        <div className="flex items-center gap-2.5">
          {themes.map((theme) => {
            const isSelected = theme.className === currentTheme;
            return (
              <div
                key={theme.id}
                className="relative"
                onMouseEnter={() => setHoveredId(theme.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Theme Dot Button */}
                <motion.button
                  onClick={() => onThemeChange(theme.className)}
                  className={`h-6.5 w-6.5 rounded-full ${theme.color} cursor-pointer shadow-md ring-2 transition-all relative ${
                    isSelected ? "ring-foreground scale-110" : "ring-transparent hover:scale-105"
                  }`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                />

                {/* Micro tooltip */}
                <AnimatePresence>
                  {hoveredId === theme.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: -34, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 -translate-x-1/2 rounded-lg bg-black px-2 py-1 text-[9px] font-bold text-white shadow-xl whitespace-nowrap z-50 pointer-events-none"
                    >
                      {theme.name}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
