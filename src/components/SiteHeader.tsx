"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, HandHeart, Menu, X } from "lucide-react";
import { FacebookLogo, InstagramLogo, YouTubeLogo } from "./BrandIcons";
import { navMenu, type NavChild } from "@/lib/site";

function NavChildIcon({ icon, size = 24 }: { icon?: NavChild["icon"]; size?: number }) {
  if (icon === "youtube") return <YouTubeLogo size={size} />;
  if (icon === "facebook") return <FacebookLogo size={size} />;
  if (icon === "instagram") return <InstagramLogo size={size} />;
  return null;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const matchesPath = (prefix: string) =>
    prefix === "/" ? pathname === "/" : pathname === prefix || pathname.startsWith(`${prefix}/`);

  return (
    <header ref={navRef} className="no-print sticky top-0 z-40 border-y border-brass/70 bg-kumkum text-white shadow-md">
      <div className="container-page flex h-13 items-center justify-between gap-3">
        {/* Mobile bar label */}
        <Link href="/" className="font-heading text-lg font-bold tracking-wide text-white xl:hidden">
          Sri Ranganatha Temple
        </Link>

        {/* Desktop horizontal nav with dropdowns */}
        <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-1">
          {navMenu.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const active = item.activePaths?.some(matchesPath) ?? false;
            const isOpen = openMenu === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`whitespace-nowrap rounded-lg px-2 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.07em] transition-colors 2xl:px-3 2xl:text-xs 2xl:tracking-[0.1em] ${
                    active ? "bg-white/15 text-[#F4EBD3]" : "text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu((cur) => (cur === item.label ? null : cur))}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenu((cur) => (cur === item.label ? null : item.label))}
                  className={`inline-flex whitespace-nowrap items-center gap-1 rounded-lg px-2 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.07em] transition-colors 2xl:px-3 2xl:text-xs 2xl:tracking-[0.1em] ${
                    isOpen || active ? "bg-white/15 text-[#F4EBD3]" : "text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                  <ChevronDown size={13} aria-hidden className={`transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    aria-label={item.label}
                    className="absolute left-0 top-full z-50 w-72 pt-1.5"
                  >
                    <div className="overflow-hidden rounded-xl border border-line border-t-2 border-t-brass bg-white py-2 text-teak shadow-xl">
                      {item.children!.map((child) => {
                        const isTel = child.href.startsWith("tel:");
                        const isExternal = child.external || child.href.startsWith("http");
                        const cls =
                          "flex items-start gap-3 px-4 py-2.5 transition-colors hover:bg-brass-soft/70 focus:bg-brass-soft/70";
                        const inner = (
                          <>
                            {child.icon && (
                              <span className="mt-0.5 shrink-0">
                                <NavChildIcon icon={child.icon} size={24} />
                              </span>
                            )}
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold text-teak">{child.label}</span>
                              {child.description && (
                                <span className="mt-0.5 block text-xs text-teak-soft">{child.description}</span>
                              )}
                            </span>
                          </>
                        );
                        if (isExternal) {
                          return (
                            <a
                              key={child.label}
                              role="menuitem"
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cls}
                              onClick={() => setOpenMenu(null)}
                            >
                              {inner}
                            </a>
                          );
                        }
                        return isTel ? (
                          <a key={child.label} role="menuitem" href={child.href} className={cls} onClick={() => setOpenMenu(null)}>
                            {inner}
                          </a>
                        ) : (
                          <Link key={child.label} role="menuitem" href={child.href} className={cls} onClick={() => setOpenMenu(null)}>
                            {inner}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <Link
            href="/donate"
            className="ml-2 inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-brass bg-brass-soft px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-teak shadow-xs transition-colors hover:bg-white xl:ml-3 xl:px-4 xl:text-xs xl:tracking-[0.12em]"
          >
            <HandHeart size={14} className="text-kumkum" aria-hidden />
            Donate
          </Link>
        </nav>

        {/* Mobile/tablet menu trigger */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/donate"
            className="hidden min-h-8 items-center rounded-full border border-brass bg-brass-soft px-3 text-xs font-bold uppercase tracking-wider text-teak md:inline-flex"
          >
            Donate
          </Link>
          <button
            type="button"
            className="rounded-lg border border-white/25 bg-white/10 p-2 text-white"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile accordion dropdown drawer */}
      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-brass/50 bg-white text-teak shadow-lg xl:hidden">
          <ul className="container-page max-h-[75vh] divide-y divide-line overflow-y-auto py-2">
            {navMenu.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.label;
              if (!hasChildren) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`block py-3.5 text-base font-semibold ${pathname === item.href ? "text-kumkum" : "text-teak"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded((cur) => (cur === item.label ? null : item.label))}
                    className="flex w-full items-center justify-between py-3.5 text-left text-base font-semibold text-teak"
                  >
                    {item.label}
                    <ChevronDown size={18} className={`text-brass transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  {expanded && (
                    <ul className="mb-3 space-y-1 rounded-xl bg-limestone p-2">
                      {item.children!.map((child) => {
                        const isExternal = child.external || child.href.startsWith("http");
                        const mobileCls =
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-teak hover:bg-brass-soft";
                        const mobileInner = (
                          <>
                            {child.icon && <NavChildIcon icon={child.icon} size={20} />}
                            <span>{child.label}</span>
                          </>
                        );
                        return (
                          <li key={child.label}>
                            {isExternal ? (
                              <a
                                href={child.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className={mobileCls}
                              >
                                {mobileInner}
                              </a>
                            ) : child.href.startsWith("tel:") ? (
                              <a href={child.href} className={mobileCls}>
                                {mobileInner}
                              </a>
                            ) : (
                              <Link
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className={mobileCls}
                              >
                                {mobileInner}
                              </Link>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
