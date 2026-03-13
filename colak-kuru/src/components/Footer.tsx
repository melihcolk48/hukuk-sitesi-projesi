import { Link } from "@/i18n/routing";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Navigation");
  const tArr = useTranslations("HomePageArrays");

  const services = [
    { href: "/hizmetler/ceza-hukuku", label: tArr("practiceAreas.0.title") },
    { href: "/hizmetler/ticaret-hukuku", label: tArr("practiceAreas.1.title") },
    { href: "/hizmetler/is-hukuku", label: tArr("practiceAreas.2.title") },
    { href: "/hizmetler/bilisim-hukuku", label: tArr("practiceAreas.3.title") },
    { href: "/hizmetler/kvkk", label: tArr("practiceAreas.4.title") },
  ];

  const pages = [
    { href: "/hakkimizda", label: tNav("about") },
    { href: "/ekip", label: tNav("team") },
    { href: "/blog", label: tNav("blog") },
    { href: "/iletisim", label: tNav("contact") },
  ];

  const legal = [
    { href: "/gizlilik-politikasi", label: "Gizlilik Politikası" },
    { href: "/kvkk-aydinlatma-metni", label: "KVKK Aydınlatma Metni" },
  ];

  return (
    <footer className="bg-[#0A0C14] border-t border-[rgba(184,150,90,0.2)]">
      <div className="container-site">
        {/* Main footer grid */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-6">
              <span
                className="font-serif text-xl tracking-wide text-[#F0EDE6]"
                style={{ fontWeight: 400 }}
              >
                <span>{t("title1")}</span>{" "}
                <span className="text-[#8A8F9B]">&</span>{" "}
                <span>{t("title2")}</span>
              </span>
              <span
                className="text-[#6A6A5A] mt-0.5"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "9px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                }}
              >
                {t("subtitle")}
              </span>
            </Link>
            <p
              className="text-[#6A6A5A] mb-8 leading-relaxed"
              style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}
            >
              {t("desc")}
            </p>
            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#6A6A5A] hover:text-[#8A8F9B] transition-colors"
              style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.1em" }}
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Hizmetler */}
          <div>
            <h4
              className="text-[#8A8F9B] mb-5"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {t("services")}
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-[#9A9A8A] hover:text-[#F0EDE6] transition-colors"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sayfalar */}
          <div>
            <h4
              className="text-[#8A8F9B] mb-5"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {t("corporate")}
            </h4>
            <ul className="space-y-3">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-[#9A9A8A] hover:text-[#F0EDE6] transition-colors"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4
              className="text-[#8A8F9B] mb-5"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {t("contact")}
            </h4>
            <address
              className="not-italic space-y-3"
              style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}
            >
              <p className="text-[#9A9A8A] leading-relaxed">
                {t("address1")}<br />
                {t("address2")}
              </p>
              <p>
                <a
                  href="tel:+903121234567"
                  className="text-[#9A9A8A] hover:text-[#8A8F9B] transition-colors"
                >
                  +90 312 123 45 67
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@colakkuru.av.tr"
                  className="text-[#9A9A8A] hover:text-[#8A8F9B] transition-colors"
                >
                  info@colakkuru.av.tr
                </a>
              </p>
              <p className="text-[#6A6A5A]">{t("hours")}</p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(184,150,90,0.15)] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-[#555] text-center sm:text-left"
            style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}
          >
            {t("rights", { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-5">
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[#555] hover:text-[#8A8F9B] transition-colors"
                style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
