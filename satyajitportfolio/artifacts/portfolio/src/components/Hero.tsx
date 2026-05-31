import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Github, Linkedin } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

const roles = ["Full Stack Developer", "React Developer", "Prompt Engineer", "BCA Student"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = roles[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
      } else {
        timeout.current = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => { if (timeout.current) clearTimeout(timeout.current); };
  }, [displayed, typing, roleIndex]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-grid">
      {/* Dark mode: rich layered glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full opacity-60 dark:opacity-100"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)" }} />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full opacity-40 dark:opacity-80"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-40 left-1/4 w-[600px] h-[400px] rounded-full opacity-30 dark:opacity-60"
          style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />
        {/* Dark-only ambient strip */}
        <div className="hidden dark:block absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="max-w-3xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-8
              border border-primary/20 bg-primary/6
              dark:border-indigo-500/25 dark:bg-indigo-500/8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
            <span className="text-xs font-mono font-semibold text-primary dark:text-indigo-300/90">
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.02] mb-6"
          >
            <span className="text-white dark:text-white">Satyajit</span>
            <br />
            <span className="gradient-text">Maity.</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="h-9 flex items-center gap-1 mb-6"
          >
            <span className="text-xl md:text-2xl font-semibold text-muted-foreground dark:text-slate-300">
              {displayed}
            </span>
            <span className="w-0.5 h-6 bg-primary dark:bg-indigo-400 rounded-full cursor-blink shadow-[0_0_8px_rgba(99,102,241,0.7)]" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
            className="text-base md:text-lg text-muted-foreground dark:text-slate-400 max-w-xl leading-relaxed mb-10"
          >
            Building modern web applications and AI-powered solutions.
            Based in <span className="text-foreground dark:text-slate-300 font-medium">Durgapur, West Bengal, India.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="flex flex-wrap items-center gap-3 mb-12"
          >
            <button
              onClick={() => scrollTo("projects")}
              data-testid="button-view-projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold
                bg-primary text-white hover:bg-primary/90 transition-all
                dark:bg-indigo-600 dark:hover:bg-indigo-500
                shadow-[0_4px_14px_rgba(99,102,241,0.35)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.55)]
                hover:gap-3"
            >
              View Projects <ArrowRight size={15} />
            </button>
            <a
              href="#resume"
              data-testid="button-download-resume"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border transition-all
                border-border bg-background/50 text-foreground hover:bg-secondary
                dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download size={15} /> Resume
            </a>
            <button
              onClick={() => scrollTo("contact")}
              data-testid="button-contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border transition-all
                border-border bg-background/50 text-foreground hover:bg-secondary
                dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Mail size={15} /> Contact
            </button>
          </motion.div>

          {/* Socials + email */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="flex items-center gap-5"
          >
            {[
              { href: "https://github.com/satyajit7050", icon: <Github size={19} />, label: "GitHub" },
              { href: "https://linkedin.com/in/satyajit-maity-56977a388", icon: <Linkedin size={19} />, label: "LinkedIn" },
              { href: "https://leetcode.com/u/satyajit81/", icon: <SiLeetcode size={19} />, label: "LeetCode" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                data-testid={`link-${s.label.toLowerCase()}`}
                className="text-muted-foreground hover:text-foreground dark:text-slate-500 dark:hover:text-slate-200 transition-colors">
                {s.icon}
              </a>
            ))}
            <div className="w-px h-4 bg-border dark:bg-slate-700" />
            <a href="mailto:satyajit7050@gmail.com"
              className="text-xs font-mono text-muted-foreground dark:text-slate-500 hover:text-primary dark:hover:text-indigo-400 transition-colors">
              satyajit7050@gmail.com
            </a>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-8 hidden md:flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-muted-foreground/40 dark:text-slate-600 [writing-mode:vertical-rl]">scroll</span>
          <div className="w-px h-14 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent scroll-indicator" />
        </motion.div>
      </div>
    </section>
  );
}
