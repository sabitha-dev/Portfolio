import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowRight,
  Code2,
  Database,
  Server,
  Wrench,
  Briefcase,
  ExternalLink,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabitha K — Full Stack Developer" },
      {
        name: "description",
        content:
          "Full Stack Developer in Puducherry, India building scalable MERN, Spring Boot, and PostgreSQL applications.",
      },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const ROLES = ["Full Stack Developer", "React & Node.js Engineer", "API Architect"];

function useTypewriter(words: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const speed = del ? 45 : 85;
    const t = setTimeout(() => {
      if (!del) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDel(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDel(false);
          setI((p) => p + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return text;
}

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function Nav() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border/60" : ""
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display font-semibold text-lg">
          <span className="grid place-items-center h-8 w-8 rounded-md bg-gradient-to-br from-violet to-cyan text-primary-foreground shadow-glow">
            S
          </span>
          <span>Sabitha<span className="text-cyan">.</span></span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`px-3 py-2 text-sm rounded-md transition-colors relative ${
                  active === n.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <span className="absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-violet to-cyan" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-md bg-gradient-to-r from-violet to-cyan text-primary-foreground shadow-elegant hover:opacity-90 transition"
        >
          Hire Me <ArrowRight className="h-4 w-4" />
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-muted-foreground"
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className="block w-5 h-px bg-foreground" />
            <span className="block w-5 h-px bg-foreground" />
            <span className="block w-5 h-px bg-foreground" />
          </div>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl">
          <ul className="px-6 py-4 space-y-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm ${
                    active === n.id ? "text-foreground bg-surface" : "text-muted-foreground"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const typed = useTypewriter(ROLES);
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-hero">
      <div className="absolute inset-0 bg-grid-dots opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      {/* floating orbs */}
      <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-violet/30 blur-3xl animate-float" />
      <div className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-cyan/20 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-32 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/80 bg-surface/60 backdrop-blur text-xs text-muted-foreground animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
            </span>
            Available for opportunities
          </div>

          <h1 className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[1.05] animate-fade-up" style={{ animationDelay: "80ms" }}>
            Hi, I'm <span className="gradient-text">Sabitha K</span>
          </h1>

          <div className="mt-5 h-10 md:h-12 font-display text-2xl md:text-3xl text-foreground/90 animate-fade-up" style={{ animationDelay: "160ms" }}>
            <span>{typed}</span>
            <span className="inline-block w-[3px] h-7 md:h-8 ml-1 align-middle bg-cyan animate-blink" />
          </div>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl animate-fade-up" style={{ animationDelay: "240ms" }}>
            I build scalable web applications that solve real problems.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "320ms" }}>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-violet to-violet/80 text-primary-foreground font-medium shadow-elegant hover:shadow-glow transition-all"
            >
              View My Work <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-surface/40 backdrop-blur hover:border-cyan/60 hover:text-cyan transition-all"
            >
              Let's Talk
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 animate-fade-up" style={{ animationDelay: "420ms" }}>
            {["React", "Node.js", "TypeScript", "MySQL", "Spring Boot"].map((t, i) => (
              <span
                key={t}
                className="px-3 py-1.5 text-xs rounded-full bg-surface border border-border/80 text-muted-foreground animate-float"
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Glow card */}
        <div className="relative animate-fade-up" style={{ animationDelay: "300ms" }}>
          <div className="glow-card rounded-2xl p-[1px]">
            <div className="rounded-2xl bg-card/80 backdrop-blur-xl p-8 border border-border/60">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-violet to-cyan grid place-items-center shadow-glow">
                  <Sparkles className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Currently shipping at</div>
                  <div className="font-display font-semibold">Vilora Technology</div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                {[
                  { k: "Role", v: "Full Stack Developer" },
                  { k: "Stack", v: "MERN · Spring Boot · PostgreSQL" },
                  { k: "Location", v: "Puducherry, India" },
                  { k: "Focus", v: "Scalable APIs · Clean UI" },
                ].map((r) => (
                  <div key={r.k} className="flex justify-between gap-4 py-2 border-b border-border/50 last:border-0">
                    <span className="text-muted-foreground">{r.k}</span>
                    <span className="text-right text-foreground/90">{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative py-28 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-14 max-w-2xl">
          <div className="text-xs uppercase tracking-[0.2em] text-cyan font-medium">{eyebrow}</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold">{title}</h2>
          {subtitle && <p className="mt-4 text-muted-foreground text-lg">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function About() {
  const stats = [
    { v: "1+", l: "Years Experience" },
    { v: "3+", l: "Projects Shipped" },
    { v: "2", l: "Roles at Vilora" },
  ];
  return (
    <Section id="about" eyebrow="About" title={<>A developer who cares about <span className="gradient-text">the details</span>.</>}>
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>
            Full Stack Developer with <span className="text-foreground">1+ year</span> of professional
            experience building scalable web apps using the <span className="text-foreground">MERN stack</span>,{" "}
            <span className="text-foreground">Spring Boot</span>, and{" "}
            <span className="text-foreground">PostgreSQL</span>.
          </p>
          <p>
            I care about clean code, fast APIs, and interfaces that users actually enjoy. Based in
            Puducherry, India — open to remote freelance work and full-time roles.
          </p>
        </div>
        <div className="reveal grid sm:grid-cols-3 gap-4">
          {stats.map((s) => (
            <div
              key={s.l}
              className="gradient-border rounded-xl p-6 text-center hover:-translate-y-1 transition-transform"
            >
              <div className="font-display text-4xl font-bold gradient-text">{s.v}</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const SKILL_GROUPS = [
  { icon: Code2, title: "Frontend", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"] },
  { icon: Server, title: "Backend", items: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "JWT"] },
  { icon: Database, title: "Databases", items: ["MySQL", "PostgreSQL", "Redis"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "Linux"] },
];

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolbox"
      title={<>Tech I work with <span className="gradient-text">daily</span>.</>}
      subtitle="Pragmatic choices, modern stacks. Picked for reliability and developer experience."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SKILL_GROUPS.map((g, idx) => (
          <div
            key={g.title}
            className="reveal gradient-border rounded-2xl p-6 hover:-translate-y-1 transition-transform"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <div className="h-11 w-11 rounded-lg grid place-items-center bg-gradient-to-br from-violet/20 to-cyan/20 border border-border/70 text-cyan">
              <g.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display font-semibold text-lg">{g.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 text-xs rounded-md bg-surface border border-border/70 text-foreground/85"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Vilora Technology Pvt Ltd",
    period: "June 2025 – Present",
    points: [
      "Designed and developed scalable MERN stack applications.",
      "Built secure RESTful APIs with JWT authentication and RBAC.",
      "Improved backend efficiency by optimizing database queries and reducing redundant API calls.",
      "Contributed to debugging and stabilizing production releases.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Vilora Technology Pvt Ltd",
    period: "March 2025 – May 2025",
    points: [
      "Developed a full-stack Student Activity Management System.",
      "Built REST APIs using Node.js and Express.js.",
      "Designed relational database schema for academic data.",
      "Implemented RBAC-based authorization flow.",
    ],
  },
];

function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>Where I've <span className="gradient-text">shipped</span>.</>}
    >
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-violet/60 via-cyan/40 to-transparent" />
        <div className="space-y-10">
          {EXPERIENCE.map((e, i) => (
            <div
              key={i}
              className={`reveal relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"}`}
            >
              <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                <div className="absolute left-2.5 md:left-1/2 -translate-x-1/2 mt-2 h-3 w-3 rounded-full bg-gradient-to-br from-violet to-cyan shadow-glow" />
                <div className="text-xs uppercase tracking-wider text-cyan">{e.period}</div>
                <h3 className="mt-2 font-display text-xl font-semibold">{e.role}</h3>
                <div className="flex items-center gap-2 mt-1 text-muted-foreground md:justify-end">
                  {i % 2 !== 0 && <Briefcase className="h-4 w-4" />}
                  <span>{e.company}</span>
                  {i % 2 === 0 && <Briefcase className="h-4 w-4" />}
                </div>
              </div>
              <div className="pl-12 md:pl-0 mt-4 md:mt-0">
                <div className="gradient-border rounded-xl p-5">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const PROJECTS = [
  {
    name: "Password Manager System",
    tags: ["Next.js", "Spring Boot", "PostgreSQL"],
    blurb: "Secure password manager with encrypted credential storage.",
    points: [
      "Spring Boot backend with PostgreSQL for secure data handling.",
      "Scalable API architecture, deployed on Vercel.",
    ],
    accent: "from-violet to-cyan",
  },
  {
    name: "Student Activity Monitoring",
    tags: ["React", "Node.js", "Express", "MySQL"],
    blurb: "Role-based system for Admin, Student, and Parent workflows.",
    points: [
      "REST APIs for attendance, assignments, and performance tracking.",
      "JWT authentication and structured backend architecture.",
    ],
    accent: "from-cyan to-violet",
  },
  {
    name: "Beauty Products E-Commerce",
    tags: ["Django", "JavaScript", "MySQL"],
    blurb: "Full e-commerce with cart, checkout, and order lifecycle.",
    points: [
      "Inventory control, user auth, order processing workflow.",
      "Automated email notifications for order confirmation.",
    ],
    accent: "from-violet via-fuchsia-500 to-cyan",
  },
];

function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title={<>Things I've <span className="gradient-text">built</span>.</>}
      subtitle="A short selection of projects spanning full-stack architecture, secure APIs, and product UX."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p, i) => (
          <article
            key={p.name}
            className="reveal group relative rounded-2xl overflow-hidden border border-border/60 bg-card hover:-translate-y-1.5 transition-all duration-300 hover:shadow-elegant"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className={`h-40 bg-gradient-to-br ${p.accent} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-grid-dots opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute top-4 right-4 h-9 w-9 rounded-lg bg-background/40 backdrop-blur grid place-items-center opacity-0 group-hover:opacity-100 transition">
                <ExternalLink className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 left-5 font-display text-2xl font-bold">
                0{i + 1}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold group-hover:text-cyan transition-colors">
                {p.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>

              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground max-h-0 overflow-hidden opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-cyan flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-surface border border-border/70 text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

const CONTACTS = [
  { icon: Mail, label: "Email", value: "sabithakathirvel29@gmail.com", href: "mailto:sabithakathirvel29@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "sabitha-k-2a2753367", href: "https://linkedin.com/in/sabitha-k-2a2753367" },
  { icon: Github, label: "GitHub", value: "sabitha-dev", href: "https://github.com/sabitha-dev" },
  { icon: MapPin, label: "Location", value: "Puducherry, India", href: "#" },
];

function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent!", { description: "Thanks — I'll get back to you soon." });
    formRef.current?.reset();
  };

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title={<>Let's Build Something <span className="gradient-text">Together</span>.</>}
      subtitle="Available for freelance projects and full-time opportunities."
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="reveal space-y-4">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center gap-4 p-5 rounded-xl border border-border/60 bg-card hover:border-cyan/60 hover:bg-surface transition-all"
            >
              <div className="h-11 w-11 rounded-lg grid place-items-center bg-gradient-to-br from-violet/20 to-cyan/20 border border-border/70 text-cyan group-hover:scale-110 transition-transform">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                <div className="font-medium truncate">{c.value}</div>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-cyan group-hover:translate-x-1 transition-all" />
            </a>
          ))}
        </div>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          className="reveal gradient-border rounded-2xl p-7 space-y-4"
        >
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Name</label>
            <input
              required
              className="mt-1.5 w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-cyan/70 focus:ring-1 focus:ring-cyan/50 transition"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
            <input
              required
              type="email"
              className="mt-1.5 w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-cyan/70 focus:ring-1 focus:ring-cyan/50 transition"
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              required
              rows={5}
              className="mt-1.5 w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-cyan/70 focus:ring-1 focus:ring-cyan/50 transition resize-none"
              placeholder="Tell me about your project…"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-violet to-cyan text-primary-foreground font-medium shadow-elegant hover:shadow-glow transition-all"
          >
            Send Message <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 lg:px-10 py-10">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>Designed & Built by <span className="text-foreground">Sabitha K</span> — 2025</div>
        <div className="flex items-center gap-3">
          <a href="https://github.com/sabitha-dev" target="_blank" rel="noreferrer" className="h-9 w-9 grid place-items-center rounded-md border border-border hover:border-cyan/60 hover:text-cyan transition">
            <Github className="h-4 w-4" />
          </a>
          <a href="https://linkedin.com/in/sabitha-k-2a2753367" target="_blank" rel="noreferrer" className="h-9 w-9 grid place-items-center rounded-md border border-border hover:border-cyan/60 hover:text-cyan transition">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="mailto:sabithakathirvel29@gmail.com" className="h-9 w-9 grid place-items-center rounded-md border border-border hover:border-cyan/60 hover:text-cyan transition">
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function Portfolio() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </div>
  );
}
