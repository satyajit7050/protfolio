import { motion } from "framer-motion";
import { Trophy, Code2, Zap, BookOpen, Sparkles } from "lucide-react";

const items = [
  {
    icon: <Trophy size={20} />,
    title: "GDG DevFest Durgapur 2025",
    desc: "Participated in Google Developer Group's annual developer festival, networking and learning from industry experts.",
    color: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: <Code2 size={20} />,
    title: "Full Stack MERN Applications",
    desc: "Built and deployed complete full-stack applications with authentication, REST APIs, and responsive front-end interfaces.",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  },
  {
    icon: <Zap size={20} />,
    title: "LeetCode Problem Solver",
    desc: "Active algorithmic problem solver focused on Data Structures, Algorithms, and optimization strategies.",
    color: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  },
  {
    icon: <BookOpen size={20} />,
    title: "Strong CS Fundamentals",
    desc: "Solid understanding of OOP, DBMS, Operating Systems, and Computer Networks — the backbone of software engineering.",
    color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Prompt Engineering",
    desc: "Enthusiast and practitioner of AI prompt engineering using ChatGPT, Claude, and productivity-focused AI workflows.",
    color: "text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-400/20",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 relative bg-secondary/20">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Milestones</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Achievements <span className="gradient-text">& Highlights</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass p-6 rounded-2xl flex flex-col gap-4 hover:border-primary/25 transition-all"
              data-testid={`card-achievement-${i}`}
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.color}`}>
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1.5">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
              <div className="num-badge mt-auto">{String(i + 1).padStart(2, "0")}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
