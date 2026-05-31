import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Where I study</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Education <span className="gradient-text">& Background</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass rounded-2xl overflow-hidden"
        >
          {/* Header accent */}
          <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />

          <div className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <GraduationCap size={28} />
              </div>

              <div className="flex-1">
                <p className="text-xs font-mono font-bold text-primary/70 uppercase tracking-widest mb-2">Undergraduate</p>
                <h3 className="text-2xl font-bold text-foreground mb-1">Bachelor of Computer Applications</h3>
                <p className="text-lg text-muted-foreground font-medium mb-6">NSHM Knowledge Campus, Durgapur</p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-secondary/60 border border-border text-sm font-medium">
                    <Calendar size={14} className="text-primary" />
                    <span>2023 – 2027</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-secondary/60 border border-border text-sm font-medium">
                    <Award size={14} className="text-primary" />
                    <span>CGPA: <span className="gradient-text font-bold">6.94</span></span>
                  </div>
                  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-secondary/60 border border-border text-sm font-medium">
                    <BookOpen size={14} className="text-primary" />
                    <span>Final Year</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Course highlights */}
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-widest mb-4">Key Subjects</p>
              <div className="flex flex-wrap gap-2">
                {["Data Structures & Algorithms", "Object Oriented Programming", "Database Management", "Operating Systems", "Computer Networks", "Web Technologies", "Software Engineering"].map((s, i) => (
                  <span key={i} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-secondary/50 border border-border text-muted-foreground">
                    {s}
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
