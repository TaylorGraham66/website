import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Accent palettes (full class strings so Tailwind can see them)       */
/* ------------------------------------------------------------------ */

type Accent = {
  text: string;
  dot: string;
  ping: string;
  bar: string;
  glow: string;
  hover: string;
  chip: string;
  marker: string;
  art: string;
};

const accents: Record<string, Accent> = {
  orange: {
    text: "text-orange-300",
    dot: "bg-orange-400",
    ping: "bg-orange-400/50",
    bar: "from-orange-400",
    glow: "bg-orange-500/15",
    hover: "hover:border-orange-400/40 hover:shadow-orange-500/10",
    chip: "border-orange-400/30 bg-orange-400/10 text-orange-200",
    marker: "marker:text-orange-400",
    art: "text-orange-300",
  },
  red: {
    text: "text-red-300",
    dot: "bg-red-400",
    ping: "bg-red-400/50",
    bar: "from-red-400",
    glow: "bg-red-500/15",
    hover: "hover:border-red-400/40 hover:shadow-red-500/10",
    chip: "border-red-400/30 bg-red-400/10 text-red-200",
    marker: "marker:text-red-400",
    art: "text-red-300",
  },
  cyan: {
    text: "text-cyan-300",
    dot: "bg-cyan-400",
    ping: "bg-cyan-400/50",
    bar: "from-cyan-400",
    glow: "bg-cyan-500/15",
    hover: "hover:border-cyan-400/40 hover:shadow-cyan-500/10",
    chip: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    marker: "marker:text-cyan-400",
    art: "text-cyan-300",
  },
  purple: {
    text: "text-purple-300",
    dot: "bg-purple-400",
    ping: "bg-purple-400/50",
    bar: "from-purple-400",
    glow: "bg-purple-500/15",
    hover: "hover:border-purple-400/40 hover:shadow-purple-500/10",
    chip: "border-purple-400/30 bg-purple-400/10 text-purple-200",
    marker: "marker:text-purple-400",
    art: "text-purple-300",
  },
  green: {
    text: "text-green-300",
    dot: "bg-green-400",
    ping: "bg-green-400/50",
    bar: "from-green-400",
    glow: "bg-green-500/15",
    hover: "hover:border-green-400/40 hover:shadow-green-500/10",
    chip: "border-green-400/30 bg-green-400/10 text-green-200",
    marker: "marker:text-green-400",
    art: "text-green-300",
  },
  yellow: {
    text: "text-yellow-300",
    dot: "bg-yellow-400",
    ping: "bg-yellow-400/50",
    bar: "from-yellow-400",
    glow: "bg-yellow-500/15",
    hover: "hover:border-yellow-400/40 hover:shadow-yellow-500/10",
    chip: "border-yellow-400/30 bg-yellow-400/10 text-yellow-200",
    marker: "marker:text-yellow-400",
    art: "text-yellow-300",
  },
};

/* ------------------------------------------------------------------ */
/* Line-art illustrations                                              */
/* ------------------------------------------------------------------ */

type ArtKind = "incident" | "redteam" | "soc" | "ai" | "outreach" | "it";

function NeuralNet() {
  const layers = [
    [60, 100, 140].map((y) => [45, y]),
    [45, 80, 120, 155].map((y) => [100, y]),
    [80, 120].map((y) => [155, y]),
  ];
  const links: ReactNode[] = [];
  for (let l = 0; l < layers.length - 1; l++) {
    for (const [x1, y1] of layers[l]) {
      for (const [x2, y2] of layers[l + 1]) {
        links.push(
          <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity={0.45} />
        );
      }
    }
  }
  return (
    <>
      {links}
      {layers.flat().map(([x, y]) => (
        <circle key={`n-${x}-${y}`} cx={x} cy={y} r={8} fill="#020617" />
      ))}
      <path d="M163 80 H185 M163 120 H185" />
      <path d="M180 74 L186 80 L180 86 M180 114 L186 120 L180 126" />
    </>
  );
}

function Art({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {kind === "incident" && (
        <>
          {/* Shield with heartbeat + magnifier */}
          <path d="M100 30 L150 48 V95 C150 130 128 155 100 170 C72 155 50 130 50 95 V48 Z" />
          <path d="M62 100 H80 L88 82 L98 120 L108 88 L115 100 H138" />
          <circle cx={150} cy={148} r={20} fill="#020617" />
          <path d="M164 162 L184 182" strokeWidth={5} />
          <path d="M100 10 V20 M130 16 L125 25 M70 16 L75 25" strokeOpacity={0.6} />
        </>
      )}

      {kind === "redteam" && (
        <>
          {/* Industrial plant under a crosshair */}
          <path d="M15 170 H185" />
          <path d="M30 170 V118 L60 133 V118 L90 133 V118 L120 133 V100 H160 V170" />
          <path d="M136 100 V62 H150 V100" />
          <path d="M140 52 C136 46 146 42 142 34 M148 52 C152 46 144 40 150 32" strokeOpacity={0.6} />
          <rect x={40} y={145} width={12} height={12} rx={2} />
          <rect x={70} y={145} width={12} height={12} rx={2} />
          <rect x={100} y={145} width={12} height={12} rx={2} />
          <path d="M132 170 V145 H148 V170" />
          <circle cx={62} cy={58} r={28} />
          <circle cx={62} cy={58} r={11} />
          <path d="M62 22 V38 M62 78 V94 M26 58 H42 M82 58 H98" />
          <path d="M84 78 L108 112" strokeDasharray="4 7" strokeOpacity={0.7} />
        </>
      )}

      {kind === "soc" && (
        <>
          {/* Monitor with dashboards and an alert */}
          <rect x={30} y={40} width={140} height={92} rx={7} />
          <path d="M42 54 H82 M42 62 H66" strokeOpacity={0.6} />
          <path d="M48 118 V98 M60 118 V84 M72 118 V104 M84 118 V90" strokeWidth={5} />
          <path d="M98 112 L114 94 L128 102 L154 70" />
          <circle cx={154} cy={70} r={5} />
          <path d="M92 132 V152 M108 132 V152 M72 156 H128" />
          <path d="M170 22 A12 12 0 0 1 182 34 M170 10 A24 24 0 0 1 194 34" strokeOpacity={0.6} />
        </>
      )}

      {kind === "ai" && <NeuralNet />}

      {kind === "outreach" && (
        <>
          {/* Presenter at a board with an audience */}
          <rect x={95} y={30} width={88} height={62} rx={4} />
          <path d="M120 92 L112 118 M158 92 L166 118" />
          <rect x={126} y={58} width={26} height={20} rx={3} />
          <path d="M131 58 V51 A8 8 0 0 1 147 51 V58" />
          <circle cx={62} cy={55} r={11} />
          <path d="M62 66 V105 M62 78 L98 62 M62 78 L50 98 M62 105 L52 135 M62 105 L72 135" />
          <circle cx={35} cy={158} r={9} />
          <circle cx={78} cy={162} r={9} />
          <circle cx={121} cy={158} r={9} />
          <circle cx={164} cy={162} r={9} />
          <path d="M20 186 A15 15 0 0 1 50 186 M63 190 A15 15 0 0 1 93 190 M106 186 A15 15 0 0 1 136 186 M149 190 A15 15 0 0 1 179 190" />
        </>
      )}

      {kind === "it" && (
        <>
          {/* Laptop being imaged, plus a wrench */}
          <rect x={40} y={45} width={115} height={76} rx={5} />
          <path d="M28 121 H167 L178 138 H17 Z" />
          <path d="M97 60 V84 M87 75 L97 85 L107 75" />
          <rect x={62} y={96} width={70} height={9} rx={4.5} />
          <path d="M66 100.5 H108" strokeWidth={4} />
          <path d="M150 176 L174 152" strokeWidth={6} />
          <path d="M187 131 A12 12 0 1 0 190 148 L182 146 L178 138 Z" />
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Experience data                                                     */
/* ------------------------------------------------------------------ */

type Job = {
  id: string;
  title: string;
  org: string;
  location: string;
  dates: string;
  current?: boolean;
  accent: keyof typeof accents;
  art: ArtKind;
  bullets: ReactNode[];
  tags: string[];
};

const jobs: Job[] = [
  {
    id: "msi",
    title: "Incident Response Intern",
    org: "Motorola Solutions",
    location: "Chicago, IL",
    dates: "May 2026 – August 2026",
    accent: "orange",
    art: "incident",
    bullets: [
      "Performed active incident response within production infrastructure utilizing enterprise tools",
      "Led a project to remove unapproved software across an enterprise-wide environment, coordinating cross-functional teams to minimize the living-off-the-land threat vector",
      "Presented the project to senior leadership, management, and other interns showcasing the process and results",
      <>Investigated and resolved security tickets originating from an <strong>EDR</strong> and SOC escalations</>,
    ],
    tags: ["Incident Response", "EDR", "LOTL Mitigation", "Leadership"],
  },
  {
    id: "redteam",
    title: "Red Team Consultant",
    org: "LSU Cybersecurity Clinic",
    location: "Baton Rouge, LA",
    dates: "January 2026 – December 2026",
    accent: "red",
    art: "redteam",
    bullets: [
      <>Planned and executed a comprehensive penetration test within a simulated Industrial Control Systems (<strong>ICS</strong>) environment</>,
      <>Built an <strong>ICS Cyber Range</strong> for government training by configuring servers in a simulated ICS environment</>,
      <>Developed practical knowledge of Operational Technology (<strong>OT</strong>) cybersecurity concepts</>,
    ],
    tags: ["Penetration Testing", "ICS", "OT Security", "Cyber Range"],
  },
  {
    id: "soc",
    title: "SOC Analyst Tier 2",
    org: "LONI",
    location: "Baton Rouge, LA",
    dates: "October 2024 – Present",
    current: true,
    accent: "cyan",
    art: "soc",
    bullets: [
      <>Analyze and triage over 4,000 security tickets across 30 clients leveraging <strong>Splunk ES</strong> and <strong>Splunk SOAR</strong></>,
      "Optimize detection searches to improve alert accuracy, reduce false positives, and strengthen threat detection",
      <>Design dashboards and custom search queries utilizing <strong>SPL</strong> to support in-depth event analysis</>,
      "Escalate to and communicate with clients performing remediation as necessary",
      "Validate Tier 1 Analyst escalations and provide real-time guidance during ticket investigations",
      "Conduct quality assessments and train analysts to improve response accuracy and performance",
    ],
    tags: ["Splunk ES", "Splunk SOAR", "SPL", "Detection Tuning"],
  },
  {
    id: "research",
    title: "AI/ML Research Assistant",
    org: "Louisiana State University",
    location: "Baton Rouge, LA",
    dates: "September 2025 – September 2026",
    accent: "purple",
    art: "ai",
    bullets: [
      <>Evaluated and benchmarked locally deployed <strong>LLMs</strong> against a proprietary custom model</>,
      <>Created high-quality datasets to train <strong>LLM</strong>-based Agents for identifying malicious activity on websites and social media</>,
      <>Performed structured <strong>OSINT</strong> collection to gather real-world examples for supervised learning workflows</>,
    ],
    tags: ["LLMs", "Benchmarking", "Datasets", "OSINT"],
  },
  {
    id: "ssl",
    title: "Outreach Chair",
    org: "Security Society at LSU",
    location: "Baton Rouge, LA",
    dates: "May 2025 – Present",
    current: true,
    accent: "green",
    art: "outreach",
    bullets: [
      "Collaborate with fellow club officers to plan and execute cybersecurity club meetings and activities",
      "Facilitate active learning by leading home lab infrastructure projects and guiding underclassmen",
      "Present cybersecurity concepts and practical skills to underclassmen to support technical learning and engagement",
      "Communicate with external companies and individuals to foster a relationship and establish connections",
    ],
    tags: ["Leadership", "Home Labs", "Mentoring", "Public Speaking"],
  },
  {
    id: "it",
    title: "IT Summer Intern",
    org: "VeraPro",
    location: "Gonzales, LA",
    dates: "February 2024 – August 2024",
    accent: "yellow",
    art: "it",
    bullets: [
      <>Enlisted for a project to image 12,000 <strong>Lenovo</strong> devices using hard keys to prepare for the upcoming school year</>,
      "Performed various hardware repairs of student devices to improve device lifecycle",
      "Fixed diverse software, account, and permission issues improving student and staff productivity",
    ],
    tags: ["Device Imaging", "Hardware Repair", "Account Management"],
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Experience() {
  return (
    <div className="min-h-[calc(100vh-64px)] px-[clamp(1rem,3vw,3rem)] py-[clamp(3rem,8vh,6rem)]">
      <div className="mx-auto w-full max-w-[min(100%,170rem)]">

        {/* Header */}
        <header className="mb-[clamp(3rem,8vh,6rem)] text-center">
          <h1 className="bg-linear-to-r from-orange-300 via-cyan-300 to-purple-300 bg-clip-text text-[clamp(2.25rem,1.25rem+3.5vw,6.5rem)] font-bold tracking-tight text-transparent">
            Experience
          </h1>
          <p className="mx-auto mt-3 max-w-[60ch] text-[clamp(1rem,0.75rem+0.6vw,1.8rem)] text-gray-300">
            Incident response, security operations, offensive security, and AI research.
          </p>
        </header>

        {/* Timeline */}
        <ol className="relative flex flex-col gap-[clamp(2.5rem,7vh,5.5rem)]">

          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-4 w-0.5 -translate-x-1/2 bg-linear-to-b from-orange-400/70 via-cyan-400/50 to-yellow-400/60 md:left-1/2"
          />

          {jobs.map((job, i) => {
            const a = accents[job.accent];
            const cardRight = i % 2 === 0;

            return (
              <li
                key={job.id}
                id={job.id}
                className="group relative grid scroll-mt-28 grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-4 md:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] md:gap-x-0"
              >

                {/* Timeline node */}
                <div className="col-start-1 row-start-1 flex justify-center self-start pt-8 md:col-start-2 md:self-center md:pt-0">
                  <span className="relative flex size-5">
                    {job.current && (
                      <span className={`absolute inset-0 rounded-full ${a.ping} animate-ping motion-reduce:animate-none`} />
                    )}
                    <span className={`relative size-5 rounded-full border-4 border-slate-900 ${a.dot} ring-4 ring-white/5 transition-transform duration-300 group-hover:scale-125`} />
                  </span>
                </div>

                {/* Card */}
                <article
                  className={`relative col-start-2 row-start-1 min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-[clamp(1.25rem,0.75rem+1.5vw,3.5rem)] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${a.hover} ${
                    cardRight ? "md:col-start-3" : "md:col-start-1"
                  }`}
                >
                  {/* Accent bar + corner glow */}
                  <div className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${a.bar} to-transparent`} />
                  <div className={`pointer-events-none absolute -right-20 -top-20 size-56 rounded-full ${a.glow} blur-3xl`} />

                  <div className="relative flex items-start justify-between gap-x-6">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h2 className="text-[clamp(1.25rem,0.75rem+1.3vw,3rem)] font-bold leading-tight text-white">
                          {job.title}
                        </h2>
                        {job.current && (
                          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${a.chip}`}>
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[clamp(0.95rem,0.65rem+0.55vw,1.75rem)]">
                        <span className={`font-semibold ${a.text}`}>{job.org}</span>
                        <span className="text-gray-400"> · {job.location}</span>
                      </p>
                      {/* Dates on small phones (under the org) */}
                      <p className="mt-1 text-sm text-gray-300 sm:hidden">{job.dates}</p>
                    </div>

                    {/* Dates (top right) + small art on phones/tablets */}
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <p className="hidden whitespace-nowrap pt-[0.3em] text-right text-[clamp(0.85rem,0.6rem+0.45vw,1.5rem)] text-gray-300 sm:block">
                        {job.dates}
                      </p>
                      <Art kind={job.art} className={`size-14 opacity-70 sm:size-20 md:hidden ${a.art}`} />
                    </div>
                  </div>

                  <ul className={`relative mt-4 list-disc space-y-2 pl-5 text-[clamp(0.95rem,0.7rem+0.45vw,1.6rem)] leading-relaxed text-gray-200 ${a.marker}`}>
                    {job.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>

                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span key={t} className={`rounded-none border px-3 py-1 text-[clamp(0.75rem,0.55rem+0.3vw,1.15rem)] ${a.chip}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>

                {/* Large art on the opposite side (desktop) */}
                <div
                  aria-hidden="true"
                  className={`hidden min-w-0 row-start-1 flex-col items-center justify-center gap-[clamp(1rem,2vh,2rem)] px-[clamp(1rem,2vw,3rem)] md:flex ${
                    cardRight ? "md:col-start-1" : "md:col-start-3"
                  }`}
                >
                  <Art
                    kind={job.art}
                    className={`w-[clamp(9rem,17vw,30rem)] max-w-full opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-90 motion-reduce:transition-none ${a.art}`}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
