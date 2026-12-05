import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    href: "/experience",
    title: "Experience",
    text: "Triaging thousands of alerts, training LLM Models, and educating underclassmen.",
    cta: "View full experience →",
    color: "text-orange-300",
    hover: "hover:border-orange-400/40",
  },
  {
    href: "/projects",
    title: "Projects",
    text: "Homelab Setup, App Development, Club Outreach, Websites, and much more.",
    cta: "Explore projects →",
    color: "text-red-300",
    hover: "hover:border-red-400/40",
  },
  {
    href: "/skills",
    title: "Skills & Tools",
    text: "Industry Standard Certifications, Threat Detection Tools, Red Teaming Frameworks, and Programming Languages.",
    cta: "View skills →",
    color: "text-amber-300",
    hover: "hover:border-amber-400/40",
  },
  {
    href: "/cxc",
    title: "CxC",
    text: "Research publications, security presentations, and simulated attacks through LSU's Communication across the Curriculum program.",
    cta: "View CxC work →",
    color: "text-green-300",
    hover: "hover:border-green-400/40",
  },
  {
    href: "/publications",
    title: "Publications",
    text: "Peer-reviewed research on video piracy and bot-driven content distribution within Telegram.",
    cta: "Read publications →",
    color: "text-purple-300",
    hover: "hover:border-purple-400/40",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-[calc(100dvh-4.5rem)] items-center justify-center px-[clamp(1rem,4vw,4rem)] py-[clamp(2rem,6vh,5rem)]">
      <div className="flex w-full max-w-[min(100%,140rem)] flex-col gap-[clamp(2.5rem,7vh,6rem)]">

        {/* Intro + headshot */}
        <section className="flex flex-col items-center justify-between gap-[clamp(2rem,5vw,7rem)] lg:flex-row">
          <div className="max-w-[min(100%,44rem)] text-center lg:max-w-[58%] lg:text-left">
            <h1 className="name-gradient mb-[clamp(1rem,2vh,2rem)] text-[clamp(2.25rem,1.25rem+3.5vw,6rem)] font-bold leading-tight">
              Taylor Graham
            </h1>
            <p className="text-[clamp(1rem,0.75rem+0.7vw,1.9rem)] leading-relaxed text-gray-300">
              Hello! I am a Cybersecurity Student at LSU focusing in Blue Teaming, specifically threat detection and security automation. My background also includes offensive security, penetration testing, AI/ML research, student outreach, and underclassmen mentorship.
            </p>
          </div>
          <div className="flex shrink-0 justify-center lg:pr-[clamp(0rem,6vw,10rem)]">
            <Image
              src="/images/headshot.JPG"
              width={640}
              height={640}
              sizes="(min-width: 1024px) 28rem, 60vw"
              priority
              alt="Profile"
              className="size-[clamp(10rem,5rem+16vw,28rem)] rounded-full object-cover shadow-xl [mask-image:radial-gradient(circle,black_60%,transparent_100%)]"
            />
          </div>
        </section>

        {/* Section cards: 1 per row on phones, 2 on large phones, 3 on tablets, 5 on desktops (leftovers centered) */}
        <section className="stagger flex flex-wrap justify-center gap-(--g) [--g:clamp(1rem,1.5vw,2.25rem)]">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="basis-full sm:basis-[calc((100%-var(--g))/2)] md:basis-[calc((100%-2*var(--g))/3)] lg:basis-[calc((100%-4*var(--g))/5)]"
            >
              <div
                className={`group flex h-full cursor-pointer flex-col items-center rounded-[clamp(0.75rem,1vw,1.5rem)] border border-white/10 bg-white/5 p-[clamp(1rem,0.6rem+1.1vw,2.25rem)] text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-2xl motion-reduce:hover:translate-y-0 ${c.hover}`}
              >
                <h2 className={`mb-[clamp(0.5rem,1vh,1rem)] text-[clamp(1.25rem,0.95rem+0.9vw,2.4rem)] font-semibold ${c.color}`}>
                  {c.title}
                </h2>
                <p className="flex-grow text-[clamp(0.9rem,0.72rem+0.45vw,1.4rem)] leading-relaxed text-gray-300">{c.text}</p>
                <span className={`mt-[clamp(0.75rem,1.5vh,1.5rem)] text-[clamp(0.85rem,0.7rem+0.35vw,1.25rem)] group-hover:underline ${c.color}`}>
                  {c.cta}
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
