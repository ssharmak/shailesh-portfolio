"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

// Sticky top navigation bar with scroll-aware backdrop, mobile menu, and theme toggle.
// `resumeUrl` is passed from the server so it stays sourced from `.env`.
export default function NavBar({ resumeUrl }: { resumeUrl: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">S.</span>
          <span>
            shailesh<span className="brand-muted">.dev</span>
          </span>
        </a>

        <div className={`nav-links ${open ? "nav-links-open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          {resumeUrl ? (
            <a
              className="nav-resume"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <ArrowUpRight size={14} />
            </a>
          ) : null}
        </div>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
