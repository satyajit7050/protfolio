import { motion } from "framer-motion";
import { Code, Brain, MapPin, GraduationCap } from "lucide-react";

const stats = [
  { label: "Projects Built", value: "4+" },
  { label: "Technologies", value: "20+" },
  { label: "CGPA", value: "6.94" },
  { label: "Year", value: "BCA 3rd" },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Who I am</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left – text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-5 text-base md:text-lg text-muted-foreground dark:text-slate-400 leading-relaxed">
              <p>
                I'm <span className="text-foreground dark:text-white font-semibold">Satyajit Maity</span>, a BCA student passionate about Full Stack Development, Modern Web Technologies, and Artificial Intelligence.
              </p>
              <p>
                I enjoy building responsive web applications using React, Tailwind CSS, Node.js, Express.js, and MongoDB. I continuously sharpen my problem-solving skills through LeetCode challenges and actively explore Prompt Engineering.
              </p>
              <p>
                My goal is to become a skilled Software Engineer capable of developing scalable applications and innovative AI-powered solutions.
              </p>
            </div>

            {/* Info chips */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: <MapPin size={14} />, text: "Durgapur, West Bengal, India" },
                { icon: <GraduationCap size={14} />, text: "NSHM Knowledge Campus" },
              ].map((chip, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground border border-border rounded-lg px-4 py-2
                  dark:text-slate-400 dark:border-slate-800 dark:bg-slate-900/40">
                  <span className="text-primary dark:text-indigo-400">{chip.icon}</span>
                  {chip.text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right – stats + cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="glass p-5 rounded-xl text-center
                    dark:bg-slate-900/50 dark:border-slate-800/60"
                >
                  <div className="text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-xs text-muted-foreground dark:text-slate-500 mt-1 font-medium">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Specialty cards */}
            {[
              { icon: <Code size={18} />, title: "Full Stack Dev", sub: "MERN Stack — React, Node, MongoDB" },
              { icon: <Brain size={18} />, title: "Prompt Engineer", sub: "AI Productivity — ChatGPT, Claude" },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="glass p-5 rounded-xl flex items-center gap-4 hover:border-primary/30 transition-all
                  dark:bg-slate-900/50 dark:border-slate-800/60 dark:hover:border-indigo-500/30"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0
                  dark:bg-indigo-500/10 dark:text-indigo-400">
                  {card.icon}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground dark:text-slate-200">{card.title}</div>
                  <div className="text-xs text-muted-foreground dark:text-slate-500 mt-0.5">{card.sub}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
