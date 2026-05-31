import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import { ExternalLink, ChevronRight } from "lucide-react";

const focus = [
  "Arrays, Strings & Hashing — foundation problems",
  "Two Pointers & Sliding Window patterns",
  "Dynamic Programming & Recursion",
  "Graphs, Trees & BFS/DFS traversal",
  "Time & Space Complexity optimization",
];

const difficulties = [
  { label: "Easy", color: "bg-emerald-400", ring: "border-emerald-400/30 text-emerald-400" },
  { label: "Medium", color: "bg-amber-400", ring: "border-amber-400/30 text-amber-400" },
  { label: "Hard", color: "bg-rose-400", ring: "border-rose-400/30 text-rose-400" },
];

export default function LeetCode() {
  return (
    <section id="leetcode" className="py-28 relative bg-secondary/20">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Problem solving</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight flex items-center gap-4">
            <SiLeetcode className="text-[#FFA116]" size={36} />
            DSA <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left – info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="glass rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Consistent algorithmic practice to sharpen problem-solving, master data structures, and write optimized code. Focused on building the foundational skills every software engineer needs.
              </p>

              <div className="space-y-3">
                {focus.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.07 }}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <ChevronRight size={16} className="text-[#FFA116] mt-0.5 shrink-0" />
                    {f}
                  </motion.div>
                ))}
              </div>
            </div>

            <a
              href="https://leetcode.com/u/satyajit81/"
              target="_blank"
              rel="noreferrer"
              data-testid="link-leetcode-profile"
              className="mt-8 inline-flex items-center gap-2 font-bold text-sm px-5 py-3 rounded-xl bg-[#FFA116]/10 text-[#FFA116] border border-[#FFA116]/20 hover:bg-[#FFA116]/20 transition-all w-fit"
            >
              <SiLeetcode size={16} /> View LeetCode Profile <ExternalLink size={14} />
            </a>
          </motion.div>

          {/* Right – profile card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-6"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#FFA116]/10 border border-[#FFA116]/25 flex items-center justify-center">
              <SiLeetcode className="text-[#FFA116]" size={40} />
            </div>

            <div>
              <h3 className="text-xl font-black text-foreground">Satyajit Maity</h3>
              <p className="text-sm font-mono text-muted-foreground">@satyajit81</p>
            </div>

            <div className="w-full grid grid-cols-3 gap-4">
              {difficulties.map((d, i) => (
                <div key={i} className={`flex flex-col items-center gap-2 p-4 rounded-xl border ${d.ring} bg-card/30`}>
                  <div className={`w-3 h-3 rounded-full ${d.color}`} />
                  <span className="text-xs font-mono font-bold">{d.label}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted-foreground max-w-xs">
              Actively solving problems to strengthen DSA fundamentals and prepare for software engineering roles.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
