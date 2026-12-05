import Image from "next/image";

/* ------------------------------------------------------------------ */
/* Official logos (stored in /public/images)                           */
/* ------------------------------------------------------------------ */

const logos: Record<string, string> = {
  /* Certifications */
  "CompTIA Pentest+": "/images/comptia-pentest-plus.png",
  "CompTIA Security+": "/images/comptia-security-plus.png",
  "Splunk Core Certified Power User": "/images/splunk-core-certified-power-user.png",

  /* Security tools */
  "Splunk Enterprise Security": "/images/splunk-logo.svg",
  "Splunk SOAR": "/images/splunk-logo.svg",
  "Palo Alto XDR": "/images/cortex-logo.svg",
  "Palo Alto XSOAR": "/images/cortex-logo.svg",
  Sliver: "/images/sliver-logo.png",
  Wireshark: "/images/wireshark-logo.png",
  Nmap: "/images/nmap-logo.png",

  /* Platforms & technologies */
  "Linux CLI": "/images/linux-tux.svg",
  Tailscale: "/images/tailscale-logo.svg",
  Git: "/images/git-logo.svg",
  MS365: "/images/microsoft-365-logo.svg",

  /* Programming languages */
  SPL: "/images/splunk-logo.svg",
  Java: "/images/java-logo.png",
  Python: "/images/python-logo.svg",
  Powershell: "/images/powershell-logo.svg",
};

// The logo box scales with the screen; object-contain keeps square badges and wide wordmarks undistorted.
function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <Image src={logos[name]} alt="" fill sizes="(min-width: 1024px) 20rem, 45vw" className="object-contain" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Category = {
  title: string;
  featured?: boolean;
  text: string;
  bar: string;
  glow: string;
  hover: string;
  line: string;
  skills: string[];
};

const categories: Category[] = [
  {
    title: "Certifications",
    featured: true,
    text: "text-amber-300",
    bar: "from-amber-400",
    glow: "bg-amber-500/15",
    hover: "hover:border-amber-400/40 hover:shadow-amber-500/10",
    line: "to-amber-400/40",
    skills: ["CompTIA Pentest+", "CompTIA Security+", "Splunk Core Certified Power User"],
  },
  {
    title: "Security Tools",
    text: "text-red-300",
    bar: "from-red-400",
    glow: "bg-red-500/15",
    hover: "hover:border-red-400/40 hover:shadow-red-500/10",
    line: "to-red-400/40",
    skills: [
      "Splunk Enterprise Security",
      "Splunk SOAR",
      "Palo Alto XDR",
      "Palo Alto XSOAR",
      "Sliver",
      "Wireshark",
      "Nmap",
    ],
  },
  {
    title: "Platforms & Technologies",
    text: "text-green-300",
    bar: "from-green-400",
    glow: "bg-green-500/15",
    hover: "hover:border-green-400/40 hover:shadow-green-500/10",
    line: "to-green-400/40",
    skills: ["Linux CLI", "Tailscale", "Git", "MS365"],
  },
  {
    title: "Programming Languages",
    text: "text-blue-300",
    bar: "from-blue-400",
    glow: "bg-blue-500/15",
    hover: "hover:border-blue-400/40 hover:shadow-blue-500/10",
    line: "to-blue-400/40",
    skills: ["SPL", "Java", "Python", "Powershell"],
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Skills() {
  return (
    <div className="min-h-[calc(100dvh-4.5rem)] px-[clamp(1rem,3vw,3rem)] py-[clamp(2.5rem,7vh,6rem)]">
      <div className="mx-auto flex w-full max-w-[min(100%,150rem)] flex-col gap-[clamp(2.5rem,7vh,6rem)]">

        {/* Header */}
        <header className="text-center">
          <h1 className="bg-linear-to-r from-amber-300 via-red-300 to-blue-300 bg-clip-text text-[clamp(2.25rem,1.25rem+3.5vw,6.5rem)] font-bold tracking-tight text-transparent">
            Skills & Tools
          </h1>
          <p className="mx-auto mt-3 max-w-[60ch] text-[clamp(1rem,0.75rem+0.6vw,1.8rem)] text-gray-300">
            Certifications, security tooling, platforms, and languages I work with.
          </p>
        </header>

        {categories.map((cat, ci) => (
          <section key={cat.title} aria-labelledby={`skill-cat-${ci}`}>
            {/* Category heading with fading rules on each side */}
            <div className="mb-[clamp(1.25rem,3vh,2.5rem)] flex items-center gap-[clamp(0.75rem,2vw,2rem)]">
              <span aria-hidden="true" className={`h-px flex-1 bg-linear-to-r from-transparent ${cat.line}`} />
              <h2
                id={`skill-cat-${ci}`}
                className={`text-center text-[clamp(1.4rem,0.9rem+1.6vw,3.25rem)] font-semibold ${cat.text}`}
              >
                {cat.title}
              </h2>
              <span aria-hidden="true" className={`h-px flex-1 bg-linear-to-l from-transparent ${cat.line}`} />
            </div>

            <ul className="flex flex-wrap justify-center gap-(--g) [--g:clamp(0.75rem,1.3vw,2rem)]">
              {cat.skills.map((skill) => (
                <li
                  key={skill}
                  className={
                    cat.featured
                      ? "w-full sm:w-[calc((100%-var(--g))/2)] lg:w-[calc((100%-2*var(--g))/3)] lg:max-w-[34rem]"
                      : "w-[calc((100%-var(--g))/2)] md:w-[calc((100%-3*var(--g))/4)]"
                  }
                >
                  <div
                    className={`group relative flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-center shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${cat.hover} ${
                      cat.featured
                        ? "gap-[clamp(0.75rem,1.5vw,1.5rem)] p-[clamp(1.25rem,0.75rem+1.8vw,3.5rem)]"
                        : "gap-[clamp(0.5rem,1vw,1.25rem)] p-[clamp(1rem,0.5rem+1.3vw,2.5rem)]"
                    }`}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${cat.bar} to-transparent`} />
                    <div className={`pointer-events-none absolute -right-16 -top-16 size-40 rounded-full ${cat.glow} blur-3xl`} />

                    <Logo
                      name={skill}
                      className={`transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none ${
                        cat.featured
                          ? "h-[clamp(6rem,3rem+7vw,13rem)]"
                          : "h-[clamp(4rem,2rem+5.5vw,10rem)] max-w-[clamp(7rem,3rem+9vw,16rem)]"
                      }`}
                    />
                    <span
                      className={`relative font-medium leading-snug text-gray-100 ${
                        cat.featured
                          ? "text-[clamp(1.05rem,0.8rem+0.7vw,1.85rem)]"
                          : "text-[clamp(0.9rem,0.72rem+0.5vw,1.45rem)]"
                      }`}
                    >
                      {skill}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
