import { motion } from "framer-motion";
import { Github, ExternalLink, Star, GitFork } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function GitHubStats() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const bg      = isDark ? "0d1117" : "ffffff";
  const title   = isDark ? "818cf8" : "4f46e5";
  const text    = isDark ? "94a3b8" : "475569";
  const icon    = isDark ? "a78bfa" : "6d28d9";
  const border  = isDark ? "1e293b" : "e2e8f0";
  const theme_  = isDark ? "tokyonight_duo" : "default";

  const statsUrl = `https://github-readme-stats.vercel.app/api?username=satyajit7050&show_icons=true&count_private=true&hide_border=false&theme=${theme_}&bg_color=${bg}&title_color=${title}&text_color=${text}&icon_color=${icon}&border_color=${border}&border_radius=12`;
  const langsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=satyajit7050&layout=compact&langs_count=8&hide_border=false&theme=${theme_}&bg_color=${bg}&title_color=${title}&text_color=${text}&border_color=${border}&border_radius=12`;
  const streakUrl = `https://github-readme-streak-stats.herokuapp.com/?user=satyajit7050&hide_border=false&theme=${isDark ? "tokyonight" : "default"}&background=${bg}&ring=${title}&fire=f97316&currStreakLabel=${title}&border=${border}&border_radius=12`;

  return (
    <section id="github" className="py-28 relative bg-secondary/30">
      {/* Dark glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hidden dark:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-20"
          style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.18) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="section-label mb-3">Open source</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight flex items-center gap-4">
              <Github size={36} className="text-foreground/80 dark:text-slate-300" />
              GitHub <span className="gradient-text">Stats</span>
            </h2>
          </div>
          <a
            href="https://github.com/satyajit7050"
            target="_blank"
            rel="noreferrer"
            data-testid="link-github-profile"
            className="inline-flex items-center gap-2 text-sm font-medium border rounded-lg px-5 py-2.5 transition-all
              border-border hover:bg-secondary/50 text-muted-foreground hover:text-foreground
              dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200"
          >
            <ExternalLink size={14} /> github.com/satyajit7050
          </a>
        </motion.div>

        {/* ── Row 1: Stats + Top Languages side by side ── */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">

          {/* GitHub Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 flex flex-col gap-4
              dark:bg-slate-900/50 dark:border-slate-800/70"
          >
            <div className="flex items-center gap-2 mb-1">
              <Star size={15} className="text-primary dark:text-indigo-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground dark:text-slate-500">
                GitHub Statistics
              </span>
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl">
              <img
                src={statsUrl}
                alt="GitHub Stats"
                className="w-full max-w-md rounded-xl"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Top Languages */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-6 flex flex-col gap-4
              dark:bg-slate-900/50 dark:border-slate-800/70"
          >
            <div className="flex items-center gap-2 mb-1">
              <GitFork size={15} className="text-primary dark:text-indigo-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground dark:text-slate-500">
                Top Languages
              </span>
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-xl">
              <img
                src={langsUrl}
                alt="Top Languages"
                className="w-full max-w-md rounded-xl"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>

        {/* ── Row 2: Streak full width ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-2xl p-6 flex flex-col gap-4
            dark:bg-slate-900/50 dark:border-slate-800/70"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-orange-400 text-sm">🔥</span>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground dark:text-slate-500">
              Contribution Streak
            </span>
          </div>
          <div className="flex items-center justify-center overflow-hidden rounded-xl">
            <img
              src={streakUrl}
              alt="GitHub Streak"
              className="w-full max-w-3xl rounded-xl"
              loading="lazy"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
