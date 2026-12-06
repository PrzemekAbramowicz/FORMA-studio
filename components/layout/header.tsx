"use client";

import Link from "@/components/ui/site-link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { navigation } from "@/data/studio";
import { Action } from "@/components/ui/primitives";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className="header" onKeyDown={closeOnEscape}>
      <div className="shell header-inner">
        <Logo onClick={() => setOpen(false)} />
        <nav className="desktop-nav" aria-label="Nawigacja główna">
          {navigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname.startsWith(href.slice(0, -1)) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-action">
          <Action href="/kontakt/" kind="outline">
            Porozmawiajmy o projekcie
          </Action>
        </div>
        <button
          className="menu-toggle"
          type="button"
          ref={toggle}
          aria-controls="mobile-nav"
          aria-expanded={open}
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
        </button>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label="Nawigacja mobilna" inert={!open}>
        {navigation.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={pathname.startsWith(href.slice(0, -1)) ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
