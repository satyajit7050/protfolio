import { motion } from "framer-motion";

const categories = [
  {
    label: "Frontend",
    color: "from-blue-500/15 to-indigo-500/15 border-blue-500/20",
    dot: "bg-blue-400",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap", "GSAP", "Responsive Design"],
  },
  {
    label: "Backend",
    color: "from-violet-500/15 to-purple-500/15 border-violet-500/20",
    dot: "bg-violet-400",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    label: "Database",
    color: "from-emerald-500/15 to-teal-500/15 border-emerald-500/20",
    dot: "bg-emerald-400",
    skills: ["MongoDB", "MySQL"],
  },
  {
    label: "Languages",
    color: "from-orange-500/15 to-amber-500/15 border-orange-500/20",
    dot: "bg-orange-400",
    skills: ["JavaScript", "Python", "Java", "C", "C#"],
  },
  {
    label: "Core CS",
    color: "from-rose-500/15 to-pink-500/15 border-rose-500/20",
    dot: "bg-rose-400",
    skills: ["Data Structures", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    label: "Tools",
    color: "from-sky-500/15 to-cyan-500/15 border-sky-500/20",
    dot: "bg-sky-400",
    skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"],
  },
  {
    label: "AI & Productivity",
    color: "from-fuchsia-500/15 to-purple-500/15 border-fuchsia-500/20",
    dot: "bg-fuchsia-400",
    skills: ["Prompt Engineering", "ChatGPT", "Claude AI", "AI Tooling"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="section-label mb-3">What I know</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: ci * 0.06 }}
              className={`glass p-6 rounded-2xl bg-gradient-to-br ${cat.color} border
                dark:bg-slate-900/40
                hover:scale-[1.015] transition-transform`}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className={`w-2 h-2 rounded-full ${cat.dot}`} />
                <span className="text-xs font-mono font-bold text-foreground/70 dark:text-slate-400 uppercase tracking-widest">
                  {cat.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((sk, si) => (
                  <motion.span
                    key={si}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: ci * 0.06 + si * 0.04 }}
                    className="skill-tag"
                  >
                    {sk}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
