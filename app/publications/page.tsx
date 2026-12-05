import Link from "next/link";

export default function Publications() {
  return (
    <div className="min-h-[calc(100dvh-4.5rem)] px-[clamp(1rem,3vw,3rem)] py-[clamp(2.5rem,7vh,6rem)]">
      <div className="mx-auto flex w-full max-w-[min(100%,100rem)] flex-col gap-[clamp(2rem,6vh,5rem)]">

        {/* Header */}
        <header className="text-center">
          <h1 className="text-[clamp(2.25rem,1.25rem+3.5vw,6.5rem)] font-bold tracking-tight text-purple-300">
            Publications
          </h1>
        </header>

        <article className="rise-in group relative overflow-hidden rounded-[clamp(0.75rem,1vw,1.5rem)] border border-white/10 bg-white/5 p-[clamp(1.25rem,0.6rem+2vw,4.5rem)] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/10 hover:shadow-2xl motion-reduce:hover:translate-y-0">
          <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-purple-400 to-transparent" />
          <div className="pointer-events-none absolute -right-20 -top-20 size-[clamp(10rem,20vw,22rem)] rounded-full bg-purple-500/15 blur-3xl" />

          <h2 className="relative mb-[clamp(0.5rem,1.5vh,1.25rem)] text-[clamp(1.3rem,0.85rem+1.4vw,3.25rem)] font-semibold leading-tight text-purple-300">
            Binge, Bot, Repeat: Unpacking the Ecosystem of Video Piracy on Telegram
          </h2>
          <p className="relative text-[clamp(0.9rem,0.7rem+0.45vw,1.55rem)] font-semibold leading-relaxed text-purple-100">
            Sadikshya Gyawali, Jaishnoor Kaur, <span className="font-bold text-purple-300">Taylor Graham</span>, Josef Horacek, Nowshin Tabassum, Shirin Nilizadeh, Sayak Saha Roy
          </p>
          <p className="relative mb-[clamp(0.75rem,2vh,1.75rem)] mt-1 text-[clamp(0.85rem,0.65rem+0.4vw,1.4rem)] text-gray-400">
            arXiv — 2025
          </p>
          <p className="relative mb-[clamp(1rem,2.5vh,2rem)] text-[clamp(0.95rem,0.7rem+0.5vw,1.7rem)] leading-relaxed text-gray-300">
            This paper investigates the automated distribution of pirated video content through Telegram, examining how bots are leveraged to share and monetize copyrighted material at scale. Through systematic data collection and analysis, the study characterizes the scope of this ecosystem, the techniques used to evade detection, and the broader implications for digital copyright enforcement.
          </p>
          <Link
            href="https://arxiv.org/abs/2605.08418"
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-[clamp(0.9rem,0.7rem+0.4vw,1.4rem)] text-purple-300 group-hover:underline"
          >
            Read on arXiv →
          </Link>
        </article>
      </div>
    </div>
  );
}
