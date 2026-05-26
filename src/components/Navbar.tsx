"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver — détecte la section visible
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(`#${id}`);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Déplace l'indicateur sous le lien actif
  useEffect(() => {
    const anchor = linkRefs.current.get(activeSection);
    const nav = navRef.current;
    if (!anchor || !nav) {
      setIndicatorStyle((s) => ({ ...s, opacity: 0 }));
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const linkRect = anchor.getBoundingClientRect();
    setIndicatorStyle({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  }, [activeSection]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="https://efaina.com/img/logo-removed.png"
            alt="Efaina"
            width={36}
            height={36}
            className="object-contain"
            unoptimized
          />
          <span className="font-bold text-lg text-[#0F172A] tracking-tight">Efaina</span>
        </Link>

        {/* Desktop links + sliding indicator */}
        <ul ref={navRef} className="hidden lg:flex items-center gap-1 relative">
          {/* Sliding pill indicator */}
          <span
            className="absolute bottom-0 h-full rounded-lg bg-blue-50 transition-all duration-300 ease-out pointer-events-none"
            style={{
              left: indicatorStyle.left,
              width: indicatorStyle.width,
              opacity: indicatorStyle.opacity,
            }}
          />

          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  ref={(el) => {
                    if (el) linkRefs.current.set(link.href, el);
                  }}
                  className={`relative z-10 flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-[#2563EB]"
                      : "text-[#64748B] hover:text-[#2563EB] hover:bg-blue-50"
                  }`}
                >
                  {/* Active dot */}
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 animate-pulse" />
                  )}
                  {link.label}

                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA group */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="https://efaina.com/docs/getting-started"
            className="text-sm font-medium text-[#64748B] hover:text-[#2563EB] transition-colors"
          >
            Documentation
          </Link>
          <Link
            href="https://dashboard.efaina.com/login"
            className="btn-shimmer px-4 py-2 rounded-lg text-sm font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors duration-200 glow-primary"
          >
            Connectez-vous
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="lg:hidden p-2 rounded-lg text-[#64748B] hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className="block w-5 h-0.5 bg-current mb-1 transition-transform" style={{ transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none" }} />
          <span className="block w-5 h-0.5 bg-current mb-1 transition-opacity" style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-5 h-0.5 bg-current transition-transform" style={{ transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none" }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2E8F0] px-4 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg transition-all ${
                  isActive
                    ? "text-[#2563EB] bg-blue-50 border-l-2 border-[#2563EB]"
                    : "text-[#64748B] hover:text-[#2563EB] hover:bg-blue-50"
                }`}
              >
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />}
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
            <Link
              href="https://efaina.com/docs/getting-started"
              className="block px-3 py-2.5 text-sm font-medium text-[#64748B] hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-all"
            >
              Documentation
            </Link>
            <Link
              href="https://dashboard.efaina.com/login"
              className="block px-3 py-2.5 text-sm font-semibold text-center bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors"
            >
              Connectez-vous
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
