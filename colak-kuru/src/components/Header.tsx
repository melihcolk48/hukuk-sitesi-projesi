"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";

const navLinks = [
  { href: "/hizmetler", key: "services" },
  { href: "/ekip", key: "team" },
  { href: "/hakkimizda", key: "about" },
  { href: "/blog", key: "blog" },
  { href: "/iletisim", key: "contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Navigation");

  const changeLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isLight = pathname.startsWith("/hizmetler") ||
    pathname.startsWith("/ekip") ||
    pathname.startsWith("/hakkimizda") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/iletisim") ||
    pathname.startsWith("/gizlilik") ||
    pathname.startsWith("/kvkk");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isLight
            ? "bg-[#0D0F1A] shadow-[0_1px_0_rgba(184,150,90,0.15)]"
            : "bg-transparent"
        }`}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group">
              <span
                className="font-serif text-xl tracking-wide text-[#F0EDE6] group-hover:text-[#F0EDE6] transition-colors"
                style={{ fontWeight: 400 }}
              >
                <span>ÇOLAK</span>{" "}
                <span className="text-[#8A8F9B]">&</span>{" "}
                <span>KURU</span>
              </span>
              <span
                className="text-[#9A9A8A] mt-0.5"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "9px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                }}
              >
                {locale === "en" ? "Attorneys at Law · Ankara" : "Avukatlık Ortaklığı · Ankara"}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-[#F0EDE6] ${
                    pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "active"
                      : ""
                  }`}
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  {t(link.key)}
                </Link>
              ))}
            </nav>

            {/* Lang switcher + Hamburger */}
            <div className="flex items-center gap-5">
              {/* Language */}
              <div
                className="hidden lg:flex items-center gap-2"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "11px",
                  letterSpacing: "0.15em",
                }}
              >
                <button
                  onClick={() => changeLocale("tr")}
                  className={`font-medium transition-colors ${locale === "tr" ? "text-[#8A8F9B]" : "text-[#888] hover:text-[#8A8F9B]"}`}
                >
                  TR
                </button>
                <span className="text-[#555] text-xs">|</span>
                <button
                  onClick={() => changeLocale("en")}
                  className={`font-medium transition-colors ${locale === "en" ? "text-[#8A8F9B]" : "text-[#888] hover:text-[#8A8F9B]"}`}
                >
                  EN
                </button>
              </div>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col gap-1.5 p-2"
                aria-label="Menüyü aç"
              >
                <span
                  className={`block w-6 h-px bg-[#F0EDE6] transition-all duration-200 ${
                    menuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block w-6 h-px bg-[#F0EDE6] transition-all duration-200 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block w-6 h-px bg-[#F0EDE6] transition-all duration-200 ${
                    menuOpen ? "-rotate-45 -translate-y-2.5" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/60"
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute right-0 top-0 h-full w-[min(320px,85vw)] bg-[#0D0F1A] border-l border-[rgba(184,150,90,0.2)] transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-24 pb-10 px-8">
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[#F0EDE6] hover:text-[#8A8F9B] transition-colors ${
                    pathname === link.href ? "text-[#8A8F9B]" : ""
                  }`}
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  {t(link.key)}
                </Link>
              ))}
            </nav>

            <div
              className="mt-auto flex items-center gap-3 border-t border-[rgba(184,150,90,0.2)] pt-8"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                letterSpacing: "0.15em",
              }}
            >
              <button
                  onClick={() => { changeLocale("tr"); setMenuOpen(false); }}
                  className={`font-medium transition-colors ${locale === "tr" ? "text-[#8A8F9B]" : "text-[#888] hover:text-[#8A8F9B]"}`}
                >
                  TR
                </button>
                <span className="text-[#555] text-xs">|</span>
                <button
                  onClick={() => { changeLocale("en"); setMenuOpen(false); }}
                  className={`font-medium transition-colors ${locale === "en" ? "text-[#8A8F9B]" : "text-[#888] hover:text-[#8A8F9B]"}`}
                >
                  EN
                </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
