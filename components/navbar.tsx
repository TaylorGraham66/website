"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";

const experienceLinks = [
  { id: "msi", label: "IR Intern" },
  { id: "redteam", label: "Red Team" },
  { id: "soc", label: "SOC Analyst" },
  { id: "research", label: "Research" },
  { id: "ssl", label: "Cyber Club", mobileLabel: "SSL" },
  { id: "it", label: "IT Intern" },
];

const pageLinks = [
  { href: "/projects", label: "Projects", mobileLabel: "Projects", color: "text-red-300 hover:text-red-200" },
  { href: "/skills", label: "Skills & Tools", mobileLabel: "Skills", color: "text-amber-300 hover:text-amber-200" },
  { href: "/cxc", label: "CxC", mobileLabel: "CxC", color: "text-green-300 hover:text-green-200" },
];

// How long the mobile menu takes to open/close (keep in step with duration-300 below).
const MENU_MS = 300;

// Desktop links: an underline grows in from the left on hover and stays under the current page.
const underline =
  "relative transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-current after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Distance from the top of the document, from layout alone, so entrance animations (which move
// elements with transforms while they play) can't throw off the measurement.
function docTop(el: HTMLElement) {
  let y = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) y += node.offsetTop;
  return y;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
    setExpOpen(false);
  }

  // Scroll an experience entry to the center of the visible area (below the sticky navbar).
  // Entries taller than the screen are aligned to their top instead so the title stays visible.
  function centerOn(id: string, smooth: boolean) {
    const el = document.getElementById(id);
    if (!el) return;
    const navH = navRef.current?.offsetHeight ?? 0;
    const visible = window.innerHeight - navH;
    const height = el.offsetHeight;
    const gap = height < visible ? (visible - height) / 2 : 16;
    window.scrollTo({
      top: docTop(el) - navH - gap,
      behavior: smooth && !reducedMotion() ? "smooth" : "instant",
    });
  }

  // Wait for the mobile menu to finish closing (the navbar is still shrinking until then), then center.
  function centerAfterMenu(id: string, smooth: boolean) {
    const menuStillOpen = (navRef.current?.offsetHeight ?? 0) > (barRef.current?.offsetHeight ?? 0) + 1;
    const wait = menuStillOpen && !reducedMotion() ? MENU_MS + 30 : 0;
    const timer = window.setTimeout(() => requestAnimationFrame(() => centerOn(id, smooth)), wait);
    return () => window.clearTimeout(timer);
  }

  // Already on /experience: scroll smoothly instead of jumping. Otherwise let the Link navigate.
  function goToExperience(e: ReactMouseEvent, id: string) {
    closeMenu();
    if (pathname !== "/experience") return;
    e.preventDefault();
    window.history.pushState(null, "", `/experience#${id}`);
    requestAnimationFrame(() => centerAfterMenu(id, true));
  }

  // Arriving on /experience with a hash (from another page or a direct link): center that entry.
  useEffect(() => {
    if (pathname !== "/experience") return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let cancel = () => {};
    const frame = requestAnimationFrame(() => (cancel = centerAfterMenu(id, false)));
    return () => {
      cancelAnimationFrame(frame);
      cancel();
    };
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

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

  // Close the mobile menu on any tap/click outside the navbar. The whole navbar counts as "inside" so the
  // menu button's own toggle isn't undone by this handler.
  useEffect(() => {
    if (!menuOpen) return;
    function handleOutside(event: PointerEvent) {
      if (navRef.current && event.target instanceof Node && !navRef.current.contains(event.target)) closeMenu();
    }
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <nav ref={navRef} className="sticky top-0 z-50 border-b border-white/10 bg-white/5 text-gray-300 backdrop-blur-md">
      <div
        ref={barRef}
        className="flex items-center justify-between px-[clamp(1.25rem,0.65rem+1.7vw,3rem)] py-[clamp(0.85rem,0.6rem+0.47vw,1.35rem)]"
      >
        {/* Name styled like the home page heading (orange shimmer gradient, bold); links home */}
        <div className="whitespace-nowrap text-[clamp(1.3rem,0.95rem+0.95vw,2.35rem)] font-bold leading-tight">
          <Link href="/" onClick={closeMenu} className="name-gradient transition-opacity duration-200 hover:opacity-80">
            Taylor Graham
          </Link>
        </div>

        {/* Desktop links */}
        <div className="hidden items-center gap-[clamp(1rem,0.45rem+1.5vw,2.5rem)] text-[clamp(0.9rem,0.65rem+0.55vw,1.4rem)] md:flex">
          <div className="group relative">
            <Link
              href="/experience"
              aria-current={isActive("/experience") ? "page" : undefined}
              className={`${underline} text-orange-300 hover:text-orange-200 ${isActive("/experience") ? "after:scale-x-100" : "after:scale-x-0"}`}
            >
              Experience
            </Link>
            {/* Dropdown fades and slides down on hover or keyboard focus */}
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 ease-out group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex min-w-[9em] flex-col rounded-lg border border-white/10 bg-slate-900/80 text-[clamp(0.8rem,0.55rem+0.38vw,1.1rem)] shadow-lg backdrop-blur-md">
                {experienceLinks.map((l) => (
                  <Link
                    key={l.id}
                    href={`/experience#${l.id}`}
                    scroll={false}
                    onClick={(e) => goToExperience(e, l.id)}
                    className="px-[1.15em] py-[0.6em] transition-all duration-200 hover:translate-x-1 hover:text-orange-300"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {pageLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`${underline} ${l.color} ${isActive(l.href) ? "after:scale-x-100" : "after:scale-x-0"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Menu button: three bars morph into an X */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="relative size-[clamp(1.5rem,1.2rem+1.3vw,1.9rem)] md:hidden"
        >
          {[
            menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[18%]",
            menuOpen ? "top-1/2 -translate-y-1/2 opacity-0" : "top-1/2 -translate-y-1/2",
            menuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-[18%]",
          ].map((pos, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`absolute inset-x-0 h-0.5 rounded-full bg-current transition-all duration-300 ease-out ${pos}`}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu: always rendered so it can slide open/closed; inert (unfocusable) while closed */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-[0.4em] px-[clamp(1.25rem,0.65rem+1.7vw,3rem)] pb-[1.25em] text-[clamp(1rem,0.8rem+0.7vw,1.3rem)]">
            <Link href="/" onClick={closeMenu} className="py-2">Home</Link>
            <button
              type="button"
              onClick={() => setExpOpen((o) => !o)}
              aria-expanded={expOpen}
              className="flex items-center gap-2 py-2 text-left text-orange-300"
            >
              Experience
              <span aria-hidden="true" className={`text-[0.7em] transition-transform duration-300 ${expOpen ? "rotate-180" : ""}`}>▾</span>
            </button>

            {/* Experience sub-menu slides open the same way */}
            <div
              inert={!expOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                expOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="flex flex-col pl-[1.25em] text-[0.85em]">
                  {experienceLinks.map((l) => (
                    <Link
                      key={l.id}
                      href={`/experience#${l.id}`}
                      scroll={false}
                      onClick={(e) => goToExperience(e, l.id)}
                      className="py-1"
                    >
                      {l.mobileLabel ?? l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {pageLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={closeMenu} className={`py-2 ${l.color.split(" ")[0]}`}>
                {l.mobileLabel}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
