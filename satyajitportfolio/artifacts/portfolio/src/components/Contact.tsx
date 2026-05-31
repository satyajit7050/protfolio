import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin, Phone } from "lucide-react";
import emailjs from "@emailjs/browser";
import { SiLeetcode, SiWhatsapp } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || "YOUR_PUBLIC_KEY";

const contactInfo = [
  {
    icon: <Mail size={16} />,
    label: "Email",
    value: "satyajit7050@gmail.com",
    href: "mailto:satyajit7050@gmail.com",
  },
  {
    icon: <Phone size={16} />,
    label: "Phone / WhatsApp",
    value: "+91 8167084349",
    href: "https://wa.me/918167084349",
  },
  {
    icon: <MapPin size={16} />,
    label: "Location",
    value: "Durgapur, West Bengal, India",
    href: null,
  },
];

const socials = [
  {
    icon: <Github size={18} />,
    label: "GitHub",
    href: "https://github.com/satyajit7050",
    hover: "dark:hover:bg-slate-600 hover:bg-slate-800 hover:text-white",
  },
  {
    icon: <Linkedin size={18} />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/satyajit-maity-56977a388",
    hover: "hover:bg-[#0A66C2] hover:text-white",
  },
  {
    icon: <SiWhatsapp size={18} />,
    label: "WhatsApp",
    href: "https://wa.me/918167084349",
    hover: "hover:bg-[#25D366] hover:text-white",
  },
  {
    icon: <SiLeetcode size={18} />,
    label: "LeetCode",
    href: "https://leetcode.com/u/satyajit81/",
    hover: "hover:bg-[#FFA116] hover:text-black",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID") {
      toast({
        title: "EmailJS not configured",
        description: "Add your EmailJS keys as VITE_ environment variables.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          to_email: "satyajit7050@gmail.com",
          subject: form.subject,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      toast({ title: "Message sent! ✓", description: "I'll get back to you as soon as possible." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast({
        title: "Failed to send",
        description: "Please email me directly at satyajit7050@gmail.com",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputCls = `w-full rounded-xl px-4 py-3 text-sm transition-all outline-none
    bg-background/60 border border-border text-foreground placeholder:text-muted-foreground/40
    focus:border-primary/60 focus:ring-2 focus:ring-primary/20
    dark:bg-slate-900/70 dark:border-slate-700/80 dark:text-slate-200 dark:placeholder:text-slate-600
    dark:focus:border-indigo-500/60 dark:focus:ring-indigo-500/15`;

  return (
    <section id="contact" className="py-28 relative">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hidden dark:block absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-64 rounded-full opacity-30"
          style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="section-label mb-3">Let's talk</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground dark:text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            I'm actively looking for new opportunities. Whether you have a project, question,
            or just want to say hi — my inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* ── Info panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="glass rounded-2xl p-7 flex-1 dark:bg-slate-900/50 dark:border-slate-700/50">
              <h3 className="font-bold text-base mb-6 text-foreground dark:text-slate-200">Contact Info</h3>

              <div className="space-y-5 mb-8">
                {contactInfo.map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-primary
                      bg-primary/10 border border-primary/20
                      dark:bg-indigo-500/10 dark:border-indigo-500/20 dark:text-indigo-400">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground dark:text-slate-500 font-medium mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="text-sm font-semibold text-foreground dark:text-slate-200 hover:text-primary dark:hover:text-indigo-400 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-foreground dark:text-slate-200">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-border dark:border-slate-800">
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground dark:text-slate-600 mb-4">Connect</p>
                <div className="flex gap-3 flex-wrap">
                  {socials.map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noreferrer"
                      data-testid={`social-${s.label.toLowerCase()}`}
                      title={s.label}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center text-sm transition-all
                        border-border bg-secondary/40 text-foreground/70
                        dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400
                        ${s.hover}`}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp quick-chat card */}
            <a
              href="https://wa.me/918167084349"
              target="_blank"
              rel="noreferrer"
              className="glass rounded-xl p-4 flex items-center gap-3 transition-all group
                dark:bg-emerald-500/5 dark:border-emerald-500/15
                hover:border-[#25D366]/40 dark:hover:border-[#25D366]/40"
            >
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366] shrink-0">
                <SiWhatsapp size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground dark:text-slate-300 mb-0.5 group-hover:text-[#25D366] transition-colors">
                  Chat on WhatsApp
                </p>
                <p className="text-xs text-muted-foreground dark:text-slate-500 font-mono">+91 8167084349</p>
              </div>
              <span className="ml-auto text-[#25D366] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </a>
          </motion.div>

          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={submit}
              className="glass rounded-2xl p-8 flex flex-col gap-5
                dark:bg-slate-900/50 dark:border-slate-700/50">

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-muted-foreground dark:text-slate-400">Your Name</label>
                  <input id="name" name="name" type="text" required
                    value={form.name} onChange={update}
                    placeholder="John Doe"
                    className={inputCls}
                    data-testid="input-name" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-muted-foreground dark:text-slate-400">Email Address</label>
                  <input id="email" name="email" type="email" required
                    value={form.email} onChange={update}
                    placeholder="john@example.com"
                    className={inputCls}
                    data-testid="input-email" />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-muted-foreground dark:text-slate-400">Subject</label>
                <input id="subject" name="subject" type="text" required
                  value={form.subject} onChange={update}
                  placeholder="What's this about?"
                  className={inputCls}
                  data-testid="input-subject" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-muted-foreground dark:text-slate-400">Message</label>
                <textarea id="message" name="message" required rows={5}
                  value={form.message} onChange={update}
                  placeholder="Hi Satyajit, I'd love to..."
                  className={`${inputCls} resize-none`}
                  data-testid="input-message" />
              </div>

              <button
                type="submit"
                disabled={loading}
                data-testid="button-submit"
                className="flex items-center justify-center gap-2 font-bold text-sm px-6 py-3.5 rounded-xl transition-all
                  bg-primary text-white hover:bg-primary/90
                  dark:bg-indigo-600 dark:hover:bg-indigo-500
                  shadow-[0_4px_14px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.5)]
                  disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><Send size={15} /> Send Message</>
                )}
              </button>

              <p className="text-xs text-center text-muted-foreground dark:text-slate-600">
                Delivers directly to <span className="text-primary dark:text-indigo-400 font-mono">satyajit7050@gmail.com</span>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
