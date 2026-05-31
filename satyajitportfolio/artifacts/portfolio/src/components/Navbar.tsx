import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = ["About", "Skills", "Projects", "Experience", "Education", "GitHub", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-sm dark:bg-slate-950/85 dark:border-slate-800/60 dark:shadow-[0_1px_0_rgba(99,102,241,0.08)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Top gradient line on dark */}
      <div className="hidden dark:block absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-testid="logo-nav"
          className="text-xl font-black font-mono gradient-text tracking-tighter"
        >
          SM.
        </button>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              data-testid={`nav-link-${link.toLowerCase()}`}
              className="px-3.5 py-2 text-sm font-medium rounded-lg transition-all
                text-foreground/55 hover:text-foreground hover:bg-secondary/60
                dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/70"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            data-testid="toggle-theme"
            aria-label="Toggle theme"
            className="p-2 rounded-lg transition-all
              text-foreground/55 hover:text-foreground hover:bg-secondary/60
              dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/70"
          >
            {theme === "dark"
              ? <Sun size={16} className="text-amber-400" />
              : <Moon size={16} />}
          </button>

          <a
            href="#resume"
            data-testid="download-resume"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg transition-all
              bg-primary text-white hover:bg-primary/90
              dark:bg-indigo-600 dark:hover:bg-indigo-500
              shadow-[0_2px_10px_rgba(99,102,241,0.3)] hover:shadow-[0_2px_16px_rgba(99,102,241,0.5)]"
          >
            <Download size={13} /> Resume
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="toggle-mobile-menu"
            className="lg:hidden p-2 rounded-lg transition-all
              text-foreground/70 hover:bg-secondary/50
              dark:text-slate-400 dark:hover:bg-slate-800/70"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl overflow-hidden
              dark:bg-slate-950/95 dark:border-slate-800/60"
          >
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-left px-4 py-3 text-base font-medium rounded-lg transition-all
                    text-foreground/70 hover:text-foreground hover:bg-secondary/50
                    dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/60"
                >
                  {link}
                </button>
              ))}
              <a
                href="#resume"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 text-sm font-bold px-4 py-3 rounded-lg
                  bg-primary text-white dark:bg-indigo-600"
              >
                <Download size={14} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
