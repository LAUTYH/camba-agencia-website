"use client";

import { useEffect, useRef, useState } from "react";
import { INICIO_CONTENT, NAV_LINKS } from "@/data/camba";
import { CambaLogo } from "@/components/brand/CambaLogo";
import { useContactModal } from "@/components/ui/ContactDialog";

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M3 6H21M3 12H21M3 18H21"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function SiteHeader() {
  const { openContact } = useContactModal();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isWide, setIsWide] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;

    const mq = window.matchMedia("(min-width: 60rem)");
    const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");

    const syncLayout = (wide: boolean) => {
      setIsWide(wide);
      header.classList.toggle("is-wide", wide);

      if (wide) {
        if (supportsPopover) {
          try {
            if (menu.matches(":popover-open")) {
              menu.hidePopover();
            }
          } catch {
            // Ignorar si no estaba abierto como popover.
          }
        }
        menu.removeAttribute("popover");
        setMenuOpen(false);
      } else {
        menu.setAttribute("popover", "auto");
      }
    };

    syncLayout(mq.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      syncLayout(event.matches);
    };
    mq.addEventListener("change", handleChange);

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };
    menu.addEventListener("toggle", handleToggle);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !supportsPopover) {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      mq.removeEventListener("change", handleChange);
      menu.removeEventListener("toggle", handleToggle);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenuIfNarrow = () => {
    const menu = menuRef.current;
    if (!menu || isWide) return;
    if (Object.hasOwn(HTMLElement.prototype, "popover")) {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // Ignorar si ya estaba cerrado.
      }
    }
    setMenuOpen(false);
  };

  const handleFallbackToggle = () => {
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      setMenuOpen((prev) => !prev);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${isWide ? " is-wide" : ""}`}
    >
      <a
        href="#inicio-heading"
        className="visually-hidden fixed left-4 top-4 z-50 border-2 border-black bg-[#fdd740] px-4 py-2.5 text-sm font-extrabold text-black shadow-[4px_4px_0_0_#000000]"
      >
        Saltar al contenido principal
      </a>

      <div className="site-header-inner">
        <a
          href="#inicio"
          aria-label="Camba — Inicio"
          className="site-brand"
        >
          <CambaLogo decorative className="block h-5 w-auto sm:h-[1.375rem]" />
        </a>

        <nav className="site-nav" aria-label="Principal">
          <button
            ref={buttonRef}
            type="button"
            className="menu-button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            onClick={handleFallbackToggle}
          >
            <MenuIcon />
            <span>Menú</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className={`site-menu${menuOpen && !isWide ? " is-open" : ""}`}
            {...({ popover: "auto" } as Record<string, string>)}
          >
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="site-nav-link"
                  onClick={closeMenuIfNarrow}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button
                id="header-cta-hablemos"
                type="button"
                className="site-nav-cta"
                onClick={() => {
                  closeMenuIfNarrow();
                  openContact();
                }}
              >
                {INICIO_CONTENT.ctaLabel}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
