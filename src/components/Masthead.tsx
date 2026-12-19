"use client";

import { Download, Globe2, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contactLinks, sections } from "@/content/structure";
import type { Content, Lang, Section } from "@/content/types";

type Props = Pick<Content, "name" | "nav" | "skip" | "cv" | "menu"> & { lang: Lang };

export function Masthead({ lang, name, nav, skip, menu, cv }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Section>();
  const toggle = useRef<HTMLButtonElement>(null);
  const other = lang === "en" ? "ar" : "en";

  useEffect(() => {
    const targets = sections.map(id => ({ id, node: document.getElementById(id) }));
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(({ node }) => node && node.getBoundingClientRect().top <= window.innerHeight * .35);
      setActive(atEnd ? "contact" : current.at(-1)?.id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    // Respect an earlier language choice on a fresh visit to the home page.
    try {
      if (lang === "en" && !location.hash && localStorage.getItem("portfolio-lang") === "ar") {
        location.replace("/ar");
      }
    } catch { /* Storage can be disabled. Both URLs still work. */ }
  }, [lang]);

  return (
    <header onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <a className="skip" href="#main">{skip}</a>
      <div className="shell bar">
        <a className="signature" href="#cover" lang="en" aria-label={lang === "ar" ? `Abdulmalik – ${name}` : name}
          onClick={() => setOpen(false)}>Abdulmalik</a>
        <div className="actions">
          <a className="language" href={lang === "en" ? "/ar" : "/"} lang={other} hrefLang={other}
            onClick={event => {
              event.currentTarget.hash = active ?? "";
              try { localStorage.setItem("portfolio-lang", other); } catch { /* Optional preference. */ }
            }}>
            <Globe2 size={17} aria-hidden />{other === "ar" ? "العربية" : "English"}
          </a>
          <a className="button cv" href={contactLinks.cv} download><Download size={17} aria-hidden />{cv}</a>
          <button className="menu" ref={toggle} aria-label={menu} aria-controls="navigation"
            aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
        <nav id="navigation" aria-label={menu} data-open={open}>
          {sections.map(id => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{nav[id]}</a>
          ))}
          <a className="button cv" href={contactLinks.cv} download><Download size={17} aria-hidden />{cv}</a>
        </nav>
      </div>
    </header>
  );
}
