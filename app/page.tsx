import { Mail, ArrowUpRight, Download, Code2, Rocket, Globe, GraduationCap } from "lucide-react";
import Image from "next/image";
import Year from "./year";
// ---- Edit your details here ----
const me = {
  name: "Binta",
  surname: "[SURNAME]",
  role: "Software Developer",
  tagline: "I build full-stack web apps.",
  intro:
    "Computer Science student building practical full-stack applications with React, Node.js and MongoDB, and growing into Web3 and backend engineering.",
  email: "abimikubeenta@gmail.com",
  github: "https://github.com/Abim245",
  linkedin: "https://linkedin.com/in/abimiku-binta",
  cv: "/binta-cv.pdf", // put your CV in /public
};

const stats = [
  { icon: Code2, value: "4", label: "Projects built" },
  { icon: Globe, value: "2", label: "Web3 communities" },
  { icon: Rocket, value: "Full-stack", label: "React to Node.js" },
  { icon: GraduationCap, value: "200 Level", label: "B.Sc. Computer Science" },
];

const skills = [
  { group: "Programming", items: ["JavaScript", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Database", items: ["MongoDB", "Supabase"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Vite"] },
  { group: "Interests", items: ["Blockchain", "Web3", "Fintech", "Smart contracts"] },
];

const projects = [
  {
    title: "Fredlanss",
    type: "Freelance marketplace with escrow",
    role: "Backend Developer · Team · In development",
    text: "Server-side features and REST API endpoints for a marketplace connecting clients and freelancers, including an escrow-based payment flow.",
    stack: ["Node.js", "Express.js", "REST API"],
  },
  {
    title: "LifeLink",
    type: "Emergency response platform",
    role: "Full-Stack Developer · Team",
    text: "API endpoints for authentication, emergency services, donors and admin, integrated with the frontend and deployed with the team.",
    stack: ["Node.js", "Express.js", "React"],
  },
  {
    title: "FarmGuard AI",
    type: "AI-powered agricultural platform",
    role: "Full-Stack Developer · Personal",
    text: "An app that brings an AI language model into farming problem-solving, with a React frontend and a Node.js backend.",
    stack: ["React", "Node.js", "MongoDB", "LLM API"],
  },
  {
    title: "MarketDay",
    type: "E-commerce application",
    role: "Full-Stack Developer · Team",
    text: "Frontend and API integration, authentication and order features, plus debugging and deployment.",
    stack: ["React", "TypeScript"],
  },
];

const web3 = [
  {
    title: "Symbal",
    role: "Operations and community",
    text: "Community growth, partnerships and user acquisition for a Web3 gaming platform on Solana.",
  },
  {
    title: "SuperteamNG",
    role: "Community contributor",
    text: "Took part in community initiatives and Web3 ecosystem projects in Nigeria.",
  },
];

const nav = ["About", "Skills", "Projects", "Web3", "Contact"];
function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
    return (
    <div className="mb-10 text-center">
      <p className="text-xs font-medium tracking-widest text-violet-400">{kicker}</p>
      <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#070a1a]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <Code2 className="h-5 w-5 text-violet-400" aria-hidden /> {me.name}
          </a>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex" aria-label="Main">
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-white">{n}</a>
            ))}
          </nav>
          <a href="#contact" className="rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-sm font-medium text-white">
            Hire me
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="rounded bg-white/5 px-2.5 py-1 text-xs text-violet-300">Full-stack developer</span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
            Hi, I’m <span className="text-violet-400">{me.name}</span>
            <br />
            <span className="text-3xl sm:text-4xl">{me.tagline}</span>
          </h1>
          <p className="mt-5 max-w-md text-slate-400">{me.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-medium text-white">
              View my work <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={me.cv} className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm hover:bg-white/5">
              Download CV <Download className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <p className="mt-10 text-xs text-slate-500">Technologies I work with</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
            {["JavaScript", "React", "Next.js", "Node.js", "MongoDB", "Tailwind"].map((t) => (
              <span key={t} className="rounded-md border border-white/10 px-2.5 py-1">{t}</span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 -z-10 m-auto h-72 w-72 rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 blur-sm sm:h-80 sm:w-80" />
          {/* Replace with <Image src="/binta.png" .../> once you have a photo */}
          <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-full border border-white/10 bg-[#0d1130] text-7xl font-semibold text-violet-300 sm:h-72 sm:w-72">
            <Image
              src="/Binta.png"
              alt="Portrait of Binta"
              width={288}
              height={288}
              priority
              className="mx-auto h-64 w-64 rounded-full border border-white/10 object-cover sm:h-72 sm:w-72"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-y border-white/5 bg-[#0a0e24]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium tracking-widest text-violet-400">About me</p>
            <h2 className="mt-2 text-2xl font-semibold">I like building things that work</h2>
            <p className="mt-4 text-slate-400">
              I’m a Computer Science student at the African School of Economics, Abuja. I enjoy understanding
              backend systems, shipping practical products with a team, and exploring blockchain.
              I’m looking to contribute to open-source projects and grow within the Web3 ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-white/5 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">{value}</p>
                  <p className="text-xs text-slate-400">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle kicker="My skills" title="Technologies I use" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group} className="rounded-xl border border-white/10 bg-[#0a0e24] p-5">
              <h3 className="text-sm font-medium text-slate-200">{s.group}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span key={i} className="rounded-md bg-violet-500/10 px-2.5 py-1 text-xs text-violet-200">{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-y border-white/5 bg-[#0a0e24]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle kicker="Featured projects" title="Some of my recent work" />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="flex flex-col rounded-xl border border-white/10 bg-[#070a1a] p-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-violet-300">{p.type}</p>
                <p className="mt-1 text-xs text-slate-500">{p.role}</p>
                <p className="mt-4 flex-1 text-sm text-slate-400">{p.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded border border-white/10 px-2 py-0.5 text-xs text-slate-300">{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Web3 */}
      <section id="web3" className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle kicker="Web3 and community" title="Beyond the code" />
        <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
          {web3.map((w) => (
            <div key={w.title} className="rounded-xl border border-white/10 bg-[#0a0e24] p-6">
              <h3 className="font-semibold">{w.title}</h3>
              <p className="text-sm text-violet-300">{w.role}</p>
              <p className="mt-3 text-sm text-slate-400">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/5 bg-[#0a0e24]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium tracking-widest text-violet-400">Let’s work together</p>
            <h2 className="mt-2 text-2xl font-semibold">Have a project in mind?</h2>
            <p className="mt-3 max-w-sm text-sm text-slate-400">
              I’m open to team projects, open-source collaboration and Web3 opportunities.
            </p>
            <a href={`mailto:${me.email}`} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-medium text-white">
              Get in touch <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex gap-4">
              <a href={me.github} aria-label="GitHub" className="text-slate-300 hover:text-white"><GithubIcon /></a>
              <a href={me.linkedin} aria-label="LinkedIn" className="text-slate-300 hover:text-white"><LinkedinIcon /></a>
              </div>
            <a href={`mailto:${me.email}`} className="inline-flex items-center gap-2 text-sm text-slate-300">
              <Mail className="h-4 w-4 text-violet-400" aria-hidden /> {me.email}
            </a>
          </div>
        </div>
        <p className="border-t border-white/5 py-6 text-center text-xs text-slate-500">
          © <Year /> {me.name} {me.surname}. All rights reserved.        </p>
      </section>
    </main>
  );
}