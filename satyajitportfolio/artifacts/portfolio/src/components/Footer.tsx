import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

const links = [
  { icon: <Github size={16} />, href: "https://github.com/satyajit7050", label: "GitHub" },
  { icon: <Linkedin size={16} />, href: "https://linkedin.com/in/satyajit-maity-56977a388", label: "LinkedIn" },
  { icon: <SiLeetcode size={16} />, href: "https://leetcode.com/u/satyajit81/", label: "LeetCode" },
  { icon: <Mail size={16} />, href: "mailto:satyajit7050@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-black font-mono text-xl gradient-text tracking-tighter">SM.</div>

        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          Built with <Heart size={12} className="text-rose-400 fill-rose-400" /> by Satyajit Maity &mdash; &copy; {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-4">
          {links.map((l, i) => (
            <a
              key={i}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              aria-label={l.label}
              data-testid={`footer-link-${l.label.toLowerCase()}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
