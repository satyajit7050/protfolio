import { motion } from "framer-motion";
import { ExternalLink, Github, Lock } from "lucide-react";

const projects = [
  {
    num: "01",
    title: "Landing Page Project",
    desc: "Modern responsive landing page built with HTML, CSS, and JavaScript using clean UI principles and accessibility best practices.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    live: "https://landingpage-rkv43mwak-satyajit7050s-projects.vercel.app/",
    repo: "https://github.com/satyajit7050",
    accent: "from-blue-500 to-cyan-500",
    badge: "Live",
  },
  {
    num: "02",
    title: "Modern To-Do Application",
    desc: "Task management app with local storage integration, responsive design, and a productivity-focused interface built with React.",
    tech: ["React", "Tailwind CSS", "Local Storage"],
    live: "https://modern-to-do-app-teal.vercel.app/",
    repo: "https://github.com/satyajit7050",
    accent: "from-violet-500 to-purple-500",
    badge: "Live",
  },
  {
    num: "03",
    title: "Calculator Application",
    desc: "Interactive calculator featuring keyboard support, smooth UX, and precise arithmetic logic built with vanilla JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://calculator-app-coral-six.vercel.app/",
    repo: "https://github.com/satyajit7050",
    accent: "from-emerald-500 to-teal-500",
    badge: "Live",
  },
  {
    num: "04",
    title: "Habit Tracker Dashboard",
    desc: "Full Stack MERN application with authentication, user dashboard, habit management, and a complete REST API backend.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    live: null,
    repo: "https://github.com/satyajit7050",
    accent: "from-rose-500 to-pink-500",
    badge: "In Progress",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="section-label mb-3">What I've built</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <a
            href="https://github.com/satyajit7050"
            target="_blank"
            rel="noreferrer"
            data-testid="link-all-projects"
            className="inline-flex items-center gap-2 text-sm font-medium border rounded-lg px-4 py-2 transition-all
              text-muted-foreground hover:text-foreground border-border hover:bg-secondary/50
              dark:text-slate-400 dark:hover:text-slate-200 dark:border-slate-800 dark:hover:bg-slate-800/60"
          >
            <Github size={16} /> View All on GitHub
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl overflow-hidden flex flex-col group hover:border-primary/30 transition-all
                dark:bg-slate-900/50 dark:border-slate-800/70 dark:hover:border-indigo-500/30"
              data-testid={`card-project-${i}`}
            >
              {/* Accent bar */}
              <div className={`h-0.5 w-full bg-gradient-to-r ${p.accent} opacity-80`} />

              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono text-4xl font-black text-foreground/[0.06] dark:text-white/[0.05] select-none">{p.num}</span>
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
                    p.badge === "Live"
                      ? "bg-emerald-500/10 text-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "bg-amber-500/10 text-amber-500 dark:bg-amber-500/10 dark:text-amber-400"
                  }`}>
                    {p.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground dark:text-slate-100 mb-3 group-hover:text-primary dark:group-hover:text-indigo-400 transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground dark:text-slate-500 leading-relaxed flex-1 mb-6">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tech.map((t, j) => (
                    <span key={j} className="text-xs font-mono px-2.5 py-1 rounded-md
                      bg-primary/8 text-primary border border-primary/15
                      dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  {p.live ? (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      data-testid={`link-live-${i}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-all
                        bg-primary text-white hover:bg-primary/90
                        dark:bg-indigo-600 dark:hover:bg-indigo-500
                        shadow-[0_2px_10px_rgba(99,102,241,0.25)]"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg
                      bg-secondary text-muted-foreground dark:bg-slate-800 dark:text-slate-500">
                      <Lock size={14} /> Coming Soon
                    </span>
                  )}
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    data-testid={`link-repo-${i}`}
                    className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border transition-all
                      border-border hover:bg-secondary/50
                      dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200"
                  >
                    <Github size={14} /> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
