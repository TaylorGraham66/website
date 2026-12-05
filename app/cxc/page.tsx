import Link from "next/link";

type Item = {
  title: string;
  // Paper details: authors (my name highlighted) and where it was published
  paper?: { authors: string[]; me: string; venue: string; authorColor: string };
  text?: string;
  bullets?: string[];
  link?: { href: string; label: string; external?: boolean };
  color: string;
  bar: string;
  hover: string;
  marker: string;
};

const items: Item[] = [
    {
    title: "Mainframe",
    text: "Collaborate with a five-member development team to design, develop, and showcase a gamified cybersecurity learning application using React Native, Node.js, Supabase, and AI-assisted development tools.",
    link: { href: "/projects#mainframe", label: "View on projects page →" },
    color: "text-cyan-300",
    bar: "from-cyan-400",
    hover: "hover:border-cyan-400/40",
    marker: "marker:text-cyan-300",
  },
  {
    title: "Binge, Bot, Repeat: Unpacking the Ecosystem of Video Piracy on Telegram",
    text: "This paper examines how bots automate the large-scale distribution and monetization of pirated video on Telegram, mapping the ecosystem, its detection-evasion techniques, and what it means for copyright enforcement.",
    link: { href: "https://arxiv.org/abs/2605.08418", label: "Read on arXiv →", external: true },
    color: "text-green-300",
    bar: "from-green-400",
    hover: "hover:border-green-400/40",
    marker: "marker:text-green-300",
  },
  {
    title: "Cybersecurity Clinic Simulated Attack",
    text: "Collaborated with a team to develop a security plan for a fictional critical infrastructure company, conduct simulated cyberattacks, and present findings and security recommendations.",
    color: "text-orange-300",
    bar: "from-orange-400",
    hover: "hover:border-orange-400/40",
    marker: "marker:text-orange-300",
  },
  {
    title: "Cloud Security Presentation",
    text: "Taught cloud security principles to cybersecurity underclassmen and created hands-on PicoCTF challenges to reinforce the concepts.",
    link: { href: "/projects#cloudsecurity", label: "View on projects page →" },
    color: "text-blue-300",
    bar: "from-blue-400",
    hover: "hover:border-blue-400/40",
    marker: "marker:text-blue-300",
  },
  {
    title: "Privilege Escalation Presentation",
    text: "Demonstrated SUID and CronJob misconfiguration exploits live on a purpose-built vulnerable Linux VM to teach privilege escalation to club members.",
    link: { href: "/projects#privesc", label: "View on projects page →" },
    color: "text-red-300",
    bar: "from-red-400",
    hover: "hover:border-red-400/40",
    marker: "marker:text-red-300",
  },
];

export default function CxC() {
  return (
    <div className="min-h-[calc(100dvh-4.5rem)] px-[clamp(1rem,3vw,3rem)] py-[clamp(2.5rem,7vh,6rem)]">
      <div className="mx-auto flex w-full max-w-[min(100%,120rem)] flex-col gap-[clamp(2rem,6vh,5rem)]">

        {/* Header */}
        <header className="text-center">
          <h1 className="text-[clamp(2.25rem,1.25rem+3.5vw,6.5rem)] font-bold tracking-tight text-green-300">
            CxC
          </h1>
          <p className="mx-auto mt-[clamp(0.75rem,2vh,1.5rem)] max-w-[70ch] text-[clamp(1rem,0.75rem+0.6vw,1.8rem)] leading-relaxed text-gray-300">
            The{" "}
            <a
              href="https://www.lsu.edu/cxc/index.php"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-300 transition-colors duration-200 hover:text-purple-200"
            >
              Communication across the Curriculum (CxC)
            </a>{" "}
            program at LSU is a university-wide initiative that develops students communication skills across written, oral, visual, and technological disciplines. The projects below represent my work and projects relating to this program.
          </p>
        </header>

        {/* Cards: one column on phones/tablets, two on wide screens (equal heights per row) */}
        <div className="grid gap-[clamp(1rem,1.5vw,2.25rem)] lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className={`reveal group relative flex flex-col overflow-hidden rounded-[clamp(0.75rem,1vw,1.5rem)] border border-white/10 bg-white/5 p-[clamp(1.25rem,0.75rem+1.5vw,3.5rem)] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-2xl motion-reduce:hover:translate-y-0 ${item.hover}`}
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${item.bar} to-transparent`} />
              <h2 className={`mb-[clamp(0.5rem,1.5vh,1.25rem)] text-[clamp(1.25rem,0.9rem+1vw,2.6rem)] font-semibold leading-tight ${item.color}`}>
                {item.title}
              </h2>
              {item.paper && (
                <>
                  <p className={`text-[clamp(0.9rem,0.7rem+0.45vw,1.55rem)] font-semibold leading-relaxed ${item.paper.authorColor}`}>
                    {item.paper.authors.map((name, k) => (
                      <span key={name}>
                        {k > 0 && ", "}
                        {name === item.paper!.me ? <span className={`font-bold ${item.color}`}>{name}</span> : name}
                      </span>
                    ))}
                  </p>
                  <p className="mb-[clamp(0.75rem,2vh,1.75rem)] mt-1 text-[clamp(0.85rem,0.65rem+0.4vw,1.4rem)] text-gray-400">
                    {item.paper.venue}
                  </p>
                </>
              )}
              {item.text && (
                <p className="text-[clamp(0.95rem,0.7rem+0.45vw,1.6rem)] leading-relaxed text-gray-300">{item.text}</p>
              )}
              {item.bullets && (
                <ul className={`list-disc space-y-2 pl-[1.25em] text-[clamp(0.95rem,0.7rem+0.45vw,1.6rem)] leading-relaxed text-gray-200 ${item.marker}`}>
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {item.link && (
                <Link
                  href={item.link.href}
                  // External links (arXiv) open in a new tab
                  {...(item.link.external && { target: "_blank", rel: "noopener noreferrer" })}
                  className={`mt-auto self-start pt-[clamp(1rem,2vh,1.75rem)] text-[clamp(0.85rem,0.7rem+0.35vw,1.3rem)] group-hover:underline ${item.color}`}
                >
                  {item.link.label}
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
