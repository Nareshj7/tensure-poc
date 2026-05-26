"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Layers } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";


interface NavbarProps {
  currentTheme: string;
  onThemeChange: (themeClass: string) => void;
}

export default function Navbar({ currentTheme, onThemeChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "GitOps Simulator", href: "#simulator" },
    { label: "Credentials", href: "#credentials" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-card-border bg-card-bg backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-6 sm:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group cursor-pointer" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <img src="/tensure-light.svg" alt="Tensure Logo" className="h-40 w-40 object-contain" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-semibold tracking-wide text-muted hover:text-primary transition-colors relative py-1 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button & Theme Switcher */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeSwitcher currentTheme={currentTheme} onThemeChange={onThemeChange} />

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className="flex items-center gap-1.5 rounded-full bg-primary hover:bg-primary-hover px-4.5 py-2 text-sm font-semibold text-background transition-all shadow-md shadow-primary/20 active:scale-95 cursor-pointer"
          >
            Connect <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeSwitcher currentTheme={currentTheme} onThemeChange={onThemeChange} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full p-2 text-foreground hover:bg-white/[0.05] transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-t border-card-border bg-card-bg backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4 px-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-base font-semibold text-muted hover:text-primary transition-colors py-1 cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
              <hr className="border-card-border my-2" />
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-primary hover:bg-primary-hover py-3 text-sm font-bold text-background transition-all"
              >
                Connect with an Expert <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
