import { motion } from "framer-motion";
import { Briefcase, CheckCircle } from "lucide-react";

const highlights = [
  "Developed responsive full stack applications using MERN stack",
  "Built and integrated RESTful APIs with Express.js and MongoDB",
  "Implemented user authentication systems with JWT",
  "Collaborated on production-ready React.js & Tailwind CSS UIs",
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative bg-secondary/20">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Where I've worked</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass rounded-2xl p-8 md:p-10 relative overflow-hidden"
        >
          {/* Glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-start gap-8">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
              <Briefcase size={24} />
            </div>

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <h3 className="text-2xl font-bold text-foreground">Internship Trainee</h3>
                <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 w-fit">
                  Recent
                </span>
              </div>

              <p className="text-lg font-semibold gradient-text mb-6">Euphoria Genx</p>

              <div className="space-y-3">
                {highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <CheckCircle size={16} className="text-primary mt-0.5 shrink-0" />
                    {h}
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"].map((t, i) => (
                  <span key={i} className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary border border-border text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
