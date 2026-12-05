"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";

export default function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);
const [expOpen, setExpOpen] = useState(false);
const navRef = useRef<HTMLElement>(null);
const pathname = usePathname();

// Scroll an experience entry to the center of the visible area (below the sticky navbar).
// Entries taller than the screen are aligned to their top instead so the title stays visible.
function centerOn(id: string, smooth: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = navRef.current?.offsetHeight ?? 0;
  const visible = window.innerHeight - navH;
  const { top, height } = el.getBoundingClientRect();
  const gap = height < visible ? (visible - height) / 2 : 16;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: window.scrollY + top - navH - gap,
    behavior: smooth && !reduceMotion ? "smooth" : "auto",
  });
}

// Already on /experience: scroll smoothly instead of jumping. Otherwise let the Link navigate.
function goToExperience(e: ReactMouseEvent, id: string) {
  setMenuOpen(false);
  setExpOpen(false);
  if (pathname !== "/experience") return;
  e.preventDefault();
  window.history.pushState(null, "", `/experience#${id}`);
  // Wait for the mobile menu to close so the navbar height is final.
  requestAnimationFrame(() => requestAnimationFrame(() => centerOn(id, true)));
}

// Arriving on /experience with a hash (from another page or a direct link): center that entry.
useEffect(() => {
  if (pathname !== "/experience") return;
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  const frame = requestAnimationFrame(() => centerOn(id, false));
  return () => cancelAnimationFrame(frame);
}, [pathname]);

// Hash changed while already on /experience (back/forward, or edited in the address bar).
useEffect(() => {
  if (pathname !== "/experience") return;
  function onHashChange() {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) centerOn(id, true);
  }
  window.addEventListener("hashchange", onHashChange);
  window.addEventListener("popstate", onHashChange);
  return () => {
    window.removeEventListener("hashchange", onHashChange);
    window.removeEventListener("popstate", onHashChange);
  };
}, [pathname]);

function closeMenu() {
  setMenuOpen(false);
  setExpOpen(false);
}

// Close the mobile menu on any tap/click outside the navbar. The whole navbar counts as "inside" so the
// ☰ button's own toggle isn't undone by this handler (which used to reopen the menu instantly).
useEffect(() => {
  if (!menuOpen) return;
  function handleOutside(event: PointerEvent) {
    if (navRef.current && event.target instanceof Node && !navRef.current.contains(event.target)) closeMenu();
  }
  document.addEventListener("pointerdown", handleOutside);
  return () => document.removeEventListener("pointerdown", handleOutside);
}, [menuOpen]);
return (
<nav ref={navRef} className="sticky top-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10 text-gray-300">
  <div className="flex items-center justify-between px-[clamp(1.25rem,0.65rem+1.7vw,3rem)] py-[clamp(0.85rem,0.6rem+0.47vw,1.35rem)]">
    <div className="hover:text-taupe-50 text-[clamp(1.3rem,0.95rem+0.95vw,2.35rem)] leading-tight font-semibold tracking-wide">
      <Link href="/">Taylor</Link>
    </div>

    <div className="hidden md:flex items-center gap-[clamp(1rem,0.45rem+1.5vw,2.5rem)] text-[clamp(0.9rem,0.65rem+0.55vw,1.4rem)]">
      <div className="relative group">
        <Link className="text-orange-300 hover:text-orange-200 transition-colors duration-200" href="/experience">Experience</Link>
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 hidden group-hover:block">
          <div className="flex flex-col bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-lg text-[clamp(0.8rem,0.55rem+0.38vw,1.1rem)] min-w-[9em] shadow-lg">
            <Link href="/experience#msi" scroll={false} onClick={(e) => goToExperience(e, "msi")} className="px-[1.15em] py-[0.6em] hover:text-orange-300 transition">IR Intern</Link>
            <Link href="/experience#redteam" scroll={false} onClick={(e) => goToExperience(e, "redteam")} className="px-[1.15em] py-[0.6em] hover:text-orange-300 transition">Red Team</Link>
            <Link href="/experience#soc" scroll={false} onClick={(e) => goToExperience(e, "soc")} className="px-[1.15em] py-[0.6em] hover:text-orange-300 transition">SOC Analyst</Link>
            <Link href="/experience#research" scroll={false} onClick={(e) => goToExperience(e, "research")} className="px-[1.15em] py-[0.6em] hover:text-orange-300 transition">Research</Link>
            <Link href="/experience#ssl" scroll={false} onClick={(e) => goToExperience(e, "ssl")} className="px-[1.15em] py-[0.6em] hover:text-orange-300 transition">Cyber Club</Link>
            <Link href="/experience#it" scroll={false} onClick={(e) => goToExperience(e, "it")} className="px-[1.15em] py-[0.6em] hover:text-orange-300 transition">IT Intern</Link>
          </div>
        </div>
      </div>

      <Link className="text-red-300 hover:text-red-200 transition-colors duration-200" href="/projects">Projects</Link>
      <Link className="text-amber-300 hover:text-amber-200 transition-colors duration-200" href="/skills">Skills & Tools</Link>
      <Link className="text-green-300 hover:text-green-200 transition-colors duration-200" href="/cxc">CxC</Link>
      <Link className="text-purple-300 hover:text-purple-200 transition-colors duration-200" href="/publications">Publications</Link>
    </div>
    <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-[clamp(1.5rem,1.2rem+1.3vw,1.9rem)] leading-none">☰</button>
  </div>
  {menuOpen && (
  <div className="md:hidden flex flex-col gap-[0.4em] px-[clamp(1.25rem,0.65rem+1.7vw,3rem)] pb-[1.25em] text-[clamp(1rem,0.8rem+0.7vw,1.3rem)]">
    <Link href="/" onClick={closeMenu} className="py-2">Home</Link>
    <button onClick={() => setExpOpen(!expOpen)} className="text-left py-2 text-orange-300">
                Experience
    </button>
    {expOpen && (
    <div className="flex flex-col pl-[1.25em] text-[0.85em]">
      <Link href="/experience#msi" scroll={false} onClick={(e) => goToExperience(e, "msi")} className="py-1">IR Intern</Link>
      <Link href="/experience#redteam" scroll={false} onClick={(e) => goToExperience(e, "redteam")} className="py-1">Red Team</Link>
      <Link href="/experience#soc" scroll={false} onClick={(e) => goToExperience(e, "soc")} className="py-1">SOC Analyst</Link>
      <Link href="/experience#research" scroll={false} onClick={(e) => goToExperience(e, "research")} className="py-1">Research</Link>
      <Link href="/experience#ssl" scroll={false} onClick={(e) => goToExperience(e, "ssl")} className="py-1">SSL</Link>
      <Link href="/experience#it" scroll={false} onClick={(e) => goToExperience(e, "it")} className="py-1">IT Intern</Link>
    </div>)}

    <Link href="/projects" onClick={closeMenu} className="py-2 text-red-300">Projects</Link>
    <Link href="/skills" onClick={closeMenu} className="py-2 text-amber-300">Skills</Link>
    <Link href="/cxc" onClick={closeMenu} className="py-2 text-green-300">CxC</Link>
    <Link href="/publications" onClick={closeMenu} className="py-2 text-purple-300">Publications</Link>
  </div>)}
</nav>
  );
}