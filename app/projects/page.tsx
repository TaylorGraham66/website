"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/* Accent palettes (full class strings so Tailwind can see them)       */
/* ------------------------------------------------------------------ */

const accents = {
  cyan: { text: "text-cyan-300", bar: "from-cyan-400", glow: "bg-cyan-500/15", chip: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200", marker: "marker:text-cyan-400", hover: "hover:border-cyan-400/40" },
  orange: { text: "text-orange-300", bar: "from-orange-400", glow: "bg-orange-500/15", chip: "border-orange-400/30 bg-orange-400/10 text-orange-200", marker: "marker:text-orange-400", hover: "hover:border-orange-400/40" },
  purple: { text: "text-purple-300", bar: "from-purple-400", glow: "bg-purple-500/15", chip: "border-purple-400/30 bg-purple-400/10 text-purple-200", marker: "marker:text-purple-400", hover: "hover:border-purple-400/40" },
  green: { text: "text-green-300", bar: "from-green-400", glow: "bg-green-500/15", chip: "border-green-400/30 bg-green-400/10 text-green-200", marker: "marker:text-green-400", hover: "hover:border-green-400/40" },
  red: { text: "text-red-300", bar: "from-red-400", glow: "bg-red-500/15", chip: "border-red-400/30 bg-red-400/10 text-red-200", marker: "marker:text-red-400", hover: "hover:border-red-400/40" },
  yellow: { text: "text-yellow-300", bar: "from-yellow-400", glow: "bg-yellow-500/15", chip: "border-yellow-400/30 bg-yellow-400/10 text-yellow-200", marker: "marker:text-yellow-400", hover: "hover:border-yellow-400/40" },
  blue: { text: "text-blue-300", bar: "from-blue-400", glow: "bg-blue-500/15", chip: "border-blue-400/30 bg-blue-400/10 text-blue-200", marker: "marker:text-blue-400", hover: "hover:border-blue-400/40" },
  pink: { text: "text-pink-300", bar: "from-pink-400", glow: "bg-pink-500/15", chip: "border-pink-400/30 bg-pink-400/10 text-pink-200", marker: "marker:text-pink-400", hover: "hover:border-pink-400/40" },
};

/* ------------------------------------------------------------------ */
/* Project data                                                        */
/* ------------------------------------------------------------------ */

type Shot = { src: string; width: number; height: number; alt: string };

type Project = {
  id: string;
  title: string;
  dates: string;
  image: string;
  width: number;
  height: number;
  /** Several app screenshots (transparent PNGs) shown side by side instead of the single image */
  gallery?: Shot[];
  accent: keyof typeof accents;
  bullets: string[];
  tags: string[];
};

const projects: Project[] = [
  {
    id: "mainframe",
    title: "Mainframe",
    dates: "August 2026 – Present",
    image: "/images/mnfrm_mainpage.png",
    width: 645,
    height: 1272,
    gallery: [
      { src: "/images/mnfrm_signin.png", width: 644, height: 1271, alt: "Mainframe sign-in screen" },
      { src: "/images/mnfrm_mainpage.png", width: 645, height: 1272, alt: "Mainframe home screen with the lesson path" },
      { src: "/images/mnfrm_lessoncomplete.png", width: 645, height: 1272, alt: "Mainframe lesson complete screen" },
      { src: "/images/mnfrm_profile.png", width: 645, height: 1271, alt: "Mainframe profile screen with activity tracker" },
    ],
    accent: "cyan",
    bullets: [
      "Collaborate with a five-member development team to design and develop a gamified cybersecurity learning application",
      "Develop utilizing React Native, Node.js, and Supabase",
      "Leverage AI-assisted development tools, including Claude Code and ChatGPT Codex",
      "Presented and demonstrated the application to academic faculty, peers, and industry professionals",
    ],
    tags: ["React Native", "Node.js", "Supabase", "Claude Code", "ChatGPT Codex"],
  },
  {
    id: "homelab",
    title: "Home Lab",
    dates: "March 2026 – June 2026",
    image: "/images/prox.png",
    width: 1855,
    height: 971,
    accent: "orange",
    bullets: [
      "Deployed and managed a Proxmox VE hypervisor to host 5+ virtual machines",
      "Configured a Tailscale server as a layer 3 switch allowing for secure remote access to lab infrastructure",
    ],
    tags: ["Proxmox VE", "Virtualization", "Tailscale"],
  },
  {
    id: "chatroom",
    title: "Multi-Client Chatroom",
    dates: "December 2025",
    image: "/images/chatroom.jpg",
    width: 1072,
    height: 860,
    accent: "purple",
    bullets: [
      "Developed with a Python3 Flask-based backend to handle routing, application logic, and database interactions",
      "Built a responsive frontend using HTML, CSS, and JavaScript, enabling real-time user communication",
      "Designed and implemented a SQLite database to store chat messages, usernames, and system events",
    ],
    tags: ["Python", "Flask", "HTML/CSS/JS", "SQLite"],
  },
  {
    id: "cloudsecurity",
    title: "Cloud Security Presentation",
    dates: "November 2025",
    image: "/images/cloud.jpg",
    width: 2880,
    height: 2160,
    accent: "blue",
    bullets: [
      "Researched in depth topics and specific knowledge within Cloud Security",
      "Presented to underclassmen teaching them the fundamentals of Cloud Security in Cybersecurity",
    ],
    tags: ["Cloud Security", "Teaching", "PicoCTF"],
  },
  {
    id: "privesc",
    title: "Privilege Escalation Presentation & Demonstration",
    dates: "October 2025",
    image: "/images/privesc.jpg",
    width: 2880,
    height: 2160,
    accent: "red",
    bullets: [
      "Performed research on SUID and CronJob exploits involved in Privilege Escalation",
      "Presented the research and exploits to an audience of Cybersecurity students using a simulated vulnerable VM",
    ],
    tags: ["Linux", "SUID", "Cron Jobs", "Live Demo"],
  },
  {
    id: "javagame",
    title: "Java Video Game",
    dates: "January 2025 – May 2025",
    image: "/images/game.jpg",
    width: 1361,
    height: 807,
    accent: "yellow",
    bullets: [
      "Designed and programmed a video game using a custom Java library, BasicGraphics",
      "Documented classes, functions, and variables for easier use of BasicGraphics",
      "Applied the thread-manager ClockWorker within BasicGraphics to create a time-based mini-game to dodge increasingly sped-up obstacles",
      "Implemented reset, pause, and round-based logic to create a wave-survival minigame",
    ],
    tags: ["Java", "BasicGraphics", "Multithreading"],
  },
  {
    id: "securelogin",
    title: "Secure Login",
    dates: "December 2024",
    image: "/images/run_through.jpg",
    width: 582,
    height: 575,
    accent: "green",
    bullets: [
      "Developed a program using Python that enabled account creation including username, password, and an MFA question",
      "Stored created username, hashed password, and MFA question allowing users to authenticate with registered credentials",
    ],
    tags: ["Python", "Password Hashing", "MFA"],
  },
  {
    id: "hackathon",
    title: "SASE Hackathon",
    dates: "November 2024",
    image: "/images/plates.jpg",
    width: 1843,
    height: 977,
    accent: "pink",
    bullets: [
      "Led a team of students during a two-day Hackathon to build a website promoting world travel",
      "Used HTML, CSS, and JavaScript to present users with curated global food recommendations",
      "Implemented Firebase authentication, allowing users to save liked food recommendations",
    ],
    tags: ["HTML/CSS/JS", "Firebase", "Team Lead"],
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Projects() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % projects.length);
    }, 5000);
  }, [stopTimer]);

  useEffect(() => {
    startTimer();
    return stopTimer;
  }, [startTimer, stopTimer]);

  const goTo = (i: number) => {
    setIndex((i + projects.length) % projects.length);
    startTimer();
  };

  const current = projects[index];
  const arrowClass =
    "absolute top-1/2 z-10 flex size-[clamp(2.5rem,1.75rem+2vw,4rem)] -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-[clamp(1.1rem,0.8rem+0.9vw,1.9rem)] text-white backdrop-blur-sm transition hover:bg-black/75";

  return (
    <main className="px-[clamp(1rem,3vw,3rem)] py-[clamp(2.5rem,7vh,6rem)] text-white">
      <div className="mx-auto flex w-full max-w-[min(100%,140rem)] flex-col gap-[clamp(2.5rem,7vh,6rem)]">

        {/* Header (same format as Experience and Skills; title uses the Projects red from the navbar and home page) */}
        <header className="text-center">
          <h1 className="text-[clamp(2.25rem,1.25rem+3.5vw,6.5rem)] font-bold tracking-tight text-red-300">
            Projects
          </h1>
          <p className="mx-auto mt-3 max-w-[60ch] text-[clamp(1rem,0.75rem+0.6vw,1.8rem)] text-gray-300">
            Apps, labs, presentations, and builds.
          </p>
        </header>

        {/* Carousel */}
        <section
          aria-roledescription="carousel"
          aria-label="Featured projects"
          // Width is capped to ~1.9× its height so wide screens get a compact, centered frame (arrows stay close).
          className="relative mx-auto h-(--ch) w-full max-w-[calc(var(--ch)*1.9)] overflow-hidden [--ch:clamp(18rem,62vh,56rem)] rounded-[clamp(1rem,1.5vw,2rem)] border border-white/10 shadow-2xl"
          onMouseEnter={stopTimer}
          onMouseLeave={startTimer}
        >
          {/* Blurred fill so any image shape (wide or phone-tall) fills the frame */}
          <Image
            key={`bg-${current.id}`}
            src={current.image}
            alt=""
            fill
            sizes="100vw"
            className="fade-in scale-110 object-cover opacity-60 blur-2xl"
          />
          {current.gallery ? (
            /* Several phone screenshots side by side: 2 on phones, 3 on small tablets, 4 on larger screens */
            <div
              key={current.id}
              className="slide-in absolute inset-0 flex items-center justify-center gap-[clamp(0.5rem,1.5vw,2rem)] px-[clamp(3.5rem,8vw,8rem)] pb-[clamp(6.5rem,15vh,11rem)] pt-[clamp(0.75rem,2vw,2.5rem)]"
            >
              {current.gallery.map((shot, i) => (
                <div
                  key={shot.src}
                  className={`relative h-full min-w-0 shrink ${i >= 2 ? "hidden sm:block" : ""} ${i >= 3 ? "sm:hidden md:block" : ""}`}
                  style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(min-width: 768px) 22vw, 45vw"
                    priority={index === 0}
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              ))}
            </div>
          ) : (
            /* The full, uncropped image */
            <Image
              key={current.id}
              src={current.image}
              alt={current.title}
              fill
              sizes="(min-width: 1024px) 80vw, 100vw"
              priority={index === 0}
              className="slide-in object-contain p-[clamp(0.75rem,2vw,2.5rem)] pb-[clamp(6.5rem,15vh,11rem)]"
            />
          )}

          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />

          {/* Title + dates */}
          <div key={`title-${current.id}`} className="rise-in absolute inset-x-0 bottom-[clamp(2.25rem,5vh,4rem)] px-[clamp(3.5rem,8vw,8rem)] text-center">
            <a
              href={`#${current.id}`}
              className="text-[clamp(1.4rem,0.9rem+2vw,3.75rem)] font-bold leading-tight transition hover:text-orange-400"
            >
              {current.title}
            </a>
            <p className="mt-1 text-[clamp(0.85rem,0.7rem+0.45vw,1.4rem)] text-gray-300">{current.dates}</p>
          </div>

          <button aria-label="Previous project" onClick={() => goTo(index - 1)} className={`${arrowClass} left-[clamp(0.5rem,1.5vw,2rem)]`}>
            ←
          </button>
          <button aria-label="Next project" onClick={() => goTo(index + 1)} className={`${arrowClass} right-[clamp(0.5rem,1.5vw,2rem)]`}>
            →
          </button>

          {/* Position dots */}
          <div className="absolute inset-x-0 bottom-[clamp(0.75rem,2vh,1.5rem)] flex justify-center gap-[clamp(0.35rem,0.6vw,0.75rem)]">
            {projects.map((p, i) => (
              <button
                key={p.id}
                aria-label={`Show ${p.title}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`h-[clamp(0.45rem,0.6vw,0.75rem)] rounded-full transition-all ${
                  i === index ? "w-[clamp(1.5rem,2vw,2.5rem)] bg-white" : "w-[clamp(0.45rem,0.6vw,0.75rem)] bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Project sections (image alternates sides on wide screens) */}
        <div className="flex flex-col gap-[clamp(2.5rem,7vh,6rem)]">
          {projects.map((project, i) => {
            const a = accents[project.accent];
            const portrait = project.height > project.width;
            return (
              <section
                key={project.id}
                id={project.id}
                className="grid scroll-mt-28 items-center gap-[clamp(1.5rem,3vw,4rem)] lg:grid-cols-2"
              >
                {/* Card */}
                <article
                  className={`reveal relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-[clamp(1.25rem,0.75rem+1.5vw,3.5rem)] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl motion-reduce:hover:translate-y-0 ${a.hover} ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${a.bar} to-transparent`} />
                  <div className={`pointer-events-none absolute -right-20 -top-20 size-56 rounded-full ${a.glow} blur-3xl`} />

                  <div className="relative flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
                    <h2 className="text-[clamp(1.35rem,0.85rem+1.4vw,3rem)] font-bold leading-tight">{project.title}</h2>
                    <p className={`whitespace-nowrap pt-[0.3em] text-[clamp(0.85rem,0.6rem+0.45vw,1.5rem)] ${a.text}`}>{project.dates}</p>
                  </div>

                  <ul className={`relative mt-[clamp(0.75rem,1.5vh,1.5rem)] list-disc space-y-2 pl-5 text-[clamp(0.95rem,0.7rem+0.45vw,1.6rem)] leading-relaxed text-gray-200 ${a.marker}`}>
                    {project.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>

                  <div className="relative mt-[clamp(1rem,2vh,1.75rem)] flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span key={t} className={`rounded-none border px-3 py-1 text-[clamp(0.75rem,0.55rem+0.3vw,1.15rem)] ${a.chip}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>

                {/* Image (or a row of app screenshots, staggered; 2×2 on phones) */}
                {project.gallery ? (
                  <div className="reveal grid grid-cols-2 gap-[clamp(0.75rem,1.5vw,1.75rem)] sm:grid-cols-4">
                    {project.gallery.map((shot, k) => (
                      <Image
                        key={shot.src}
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 1024px) 12vw, (min-width: 640px) 23vw, 45vw"
                        className={`h-auto w-full drop-shadow-xl ${k % 2 === 1 ? "sm:translate-y-[8%]" : ""}`}
                      />
                    ))}
                  </div>
                ) : (
                <div className="reveal flex items-center justify-center">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={project.width}
                    height={project.height}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-auto max-w-full rounded-xl shadow-lg"
                    // Every image gets a screen-relative target height, expressed as a width so it never depends on the
                    // file's own pixel size (small files used to stay small) and holds its space before it loads.
                    style={{
                      width: `min(100%, calc(${portrait ? "clamp(24rem, 72vh, 56rem)" : "clamp(16rem, 62vh, 46rem)"} * ${project.width / project.height}))`,
                    }}
                  />
                </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
