"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

const links = [
  ["How It Works", "#how-it-works"],
  ["Features", "#features"],
  ["Pricing", "#final-cta"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="nav-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <Logo />
        <div className="nav-links">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <a href="/login" className="sign-in">Sign In</a>
          <a href="/signup" className="button button-sm">Get Started</a>
        </div>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="mobile-menu">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a href="/login">Sign In</a>
          <a href="/signup" className="button">Get Started</a>
        </div>
      )}
    </header>
  );
}
