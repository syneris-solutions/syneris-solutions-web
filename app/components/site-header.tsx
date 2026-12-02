"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import Icon from "./ui-icon";

const HEADER_SCROLL_THRESHOLD = 40;
const THEME_CHANGE_EVENT = "syneris-theme-change";

const pages = [
  { label: "Home", href: "/" },
  { label: "Booking", href: "/booking" },
  { label: "About Us", href: "/about-us" },
  { label: "SAP Business One", href: "/sap-business-one" },
  { label: "SAP S/4 Hana", href: "/sap-s4-hana" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact-us" },
];

function subscribeToHeaderScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getHeaderScrollSnapshot() {
  return window.scrollY >= HEADER_SCROLL_THRESHOLD;
}

function getServerHeaderScrollSnapshot() {
  return false;
}

function subscribeToTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const isScrolled = useSyncExternalStore(
    subscribeToHeaderScroll,
    getHeaderScrollSnapshot,
    getServerHeaderScrollSnapshot,
  );

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("syneris-theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      document.documentElement.dataset.theme = storedTheme;
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("syneris-theme", nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  function renderLinks(onNavigate?: () => void) {
    return pages.map((page) => (
      <Link
        key={page.href}
        className="nav-link"
        href={page.href}
        aria-current={pathname === page.href ? "page" : undefined}
        onClick={() => {
          setMenuOpen(false);
          onNavigate?.();
        }}
      >
        {page.label}
      </Link>
    ));
  }

  return (
    <header
      className={
        isScrolled
          ? "site-header site-header-scrolled"
          : pathname === "/"
            ? "site-header site-header-over-hero site-header-home-hero"
            : "site-header site-header-over-hero"
      }
    >
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Syneris Solutions home">
          <Image
            src={
              isScrolled
                ? "/images/logo/synerislogoscrolled.png"
                : "/images/logo/synerislogoinitial.png"
            }
            alt="Syneris Solutions"
            width={isScrolled ? 2105 : 2123}
            height={isScrolled ? 489 : 502}
            sizes="150px"
            priority
          />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {renderLinks()}
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            onClick={toggleTheme}
          >
            <Icon name={theme === "light" ? "moon-stars" : "sun"} size={20} />
          </button>

          <Link className="contact-button header-cta" href="/contact-us">
            Let’s talk <Icon name="arrow" size={16} />
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      <nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        data-open={menuOpen}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {renderLinks(() => setMenuOpen(false))}
        <Link className="contact-button" href="/contact-us">
          Let’s talk <Icon name="arrow" size={16} />
        </Link>
      </nav>
    </header>
  );
}
