import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";
import { Link } from "@/i18n/routing";

export const metadata: Metadata = {
  title: "Ekibimiz",
  description:
    "ÇOLAK & KURU Avukatlık Ortaklığı kurucu ortakları ve ekibi hakkında bilgi edinin.",
};

import { useTranslations } from "next-intl";

export default function TeamPage() {
  const t = useTranslations("TeamPage");
  const tArr = useTranslations("TeamPageArrays");
  const tCommon = useTranslations("Common");

  const attorneys = [
    {
      name: tArr("attorneys.0.name"),
      title: tArr("attorneys.0.title"),
      bar: tArr("attorneys.0.bar"),
      languages: tArr("attorneys.0.languages"),
      areas: [tArr("attorneys.0.areas.0"), tArr("attorneys.0.areas.1"), tArr("attorneys.0.areas.2")],
      bio: [
        tArr("attorneys.0.bio.0"),
        tArr("attorneys.0.bio.1"),
        tArr("attorneys.0.bio.2"),
      ],
      education: tArr("attorneys.0.education"),
      publications: ["[Yayın/Konferans bilgisi eklenecek]"],
    },
    {
      name: tArr("attorneys.1.name"),
      title: tArr("attorneys.1.title"),
      bar: tArr("attorneys.1.bar"),
      languages: tArr("attorneys.1.languages"),
      areas: [tArr("attorneys.1.areas.0"), tArr("attorneys.1.areas.1"), tArr("attorneys.1.areas.2")],
      bio: [
        tArr("attorneys.1.bio.0"),
        tArr("attorneys.1.bio.1"),
        tArr("attorneys.1.bio.2"),
      ],
      education: tArr("attorneys.1.education"),
      publications: ["[Yayın/Konferans bilgisi eklenecek]"],
    },
  ];
  return (
    <>
      <Header />
      <ScrollAnimator />

      {/* Page Banner */}
      <section className="bg-[#0D0F1A] pt-36 pb-20 border-b border-[rgba(184,150,90,0.15)]">
        <div className="container-site">
          <p className="section-label mb-4">{t("label")}</p>
          <h1
            className="font-serif text-[#F0EDE6]"
            style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 400, lineHeight: 1.1 }}
          >
            {t("title")}
          </h1>
          <nav className="flex items-center gap-2 mt-4" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            <Link href="/" className="text-[#666] hover:text-[#8A8F9B] transition-colors">{tCommon("home")}</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[#8A8F9B]">{t("breadcrumb")}</span>
          </nav>
        </div>
      </section>

      <main className="bg-[#F5F4F0] py-20 lg:py-32">
        <div className="container-site">
          <div className="space-y-24">
            {attorneys.map((attorney, i) => (
              <div
                key={i}
                className="animate-on-scroll grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 lg:gap-16"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {/* Photo */}
                <div>
                  <div className="aspect-[3/4] bg-[#E8E6E0] flex items-center justify-center border border-[rgba(184,150,90,0.2)]">
                    <div className="text-center text-[#999]">
                      <svg
                        width="64" height="64" viewBox="0 0 64 64"
                        fill="none" stroke="currentColor" strokeWidth="0.8"
                        className="mx-auto mb-3"
                      >
                        <circle cx="32" cy="24" r="12" />
                        <path d="M8 58c0-13.2 10.8-24 24-24s24 10.8 24 24" />
                      </svg>
                      <p style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.15em" }}>
                        {t("photoLabel")}
                      </p>
                    </div>
                  </div>

                  {/* Quick info */}
                  <div className="mt-5 space-y-3 border-t border-[rgba(184,150,90,0.2)] pt-5">
                    {[
                      { label: t("bar"), value: attorney.bar },
                      { label: t("lang"), value: attorney.languages },
                      { label: t("edu"), value: attorney.education },
                    ].map((info) => (
                      <div key={info.label}>
                        <p
                          className="text-[#8A8F9B]"
                          style={{ fontFamily: "var(--font-inter)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}
                        >
                          {info.label}
                        </p>
                        <p
                          className="text-[#555] mt-0.5"
                          style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}
                        >
                          {info.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-link mt-5"
                    style={{ color: "#8A8F9B" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>

                {/* Bio */}
                <div>
                  <h2
                    className="font-serif text-[#1A1A1A] mb-1"
                    style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 400 }}
                  >
                    {attorney.name}
                  </h2>
                  <p
                    className="text-[#8A8F9B] mb-6"
                    style={{
                      fontFamily: "var(--font-inter)", fontSize: "11px",
                      fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase",
                    }}
                  >
                    {attorney.title}
                  </p>

                  <div className="w-10 h-px bg-[#8A8F9B] mb-8" />

                  <div className="space-y-4 mb-10">
                    {attorney.bio.map((para, j) => (
                      <p
                        key={j}
                        className="text-[#444] leading-relaxed"
                        style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.8 }}
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Uzmanlık Etiketleri */}
                  <div>
                    <p
                      className="text-[#888] mb-4"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase" }}
                    >
                      {t("areas")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {attorney.areas.map((area) => (
                        <span
                          key={area}
                          className="text-[#555] border border-[rgba(184,150,90,0.35)] px-4 py-1.5"
                          style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.1em" }}
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* CTA */}
      <section className="bg-[#0A0C14] border-t border-[rgba(184,150,90,0.2)] py-20">
        <div className="container-site text-center">
          <h2
            className="font-serif text-[#F0EDE6] mb-4"
            style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 400 }}
          >
            {t("ctaTitle")}
          </h2>
          <p className="text-[#7A7A6A] mb-8" style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}>
            {t("ctaDesc")}
          </p>
          <Link href="/iletisim" className="btn-gold">
            {t("ctaBtn")}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 7h10M7 2l5 5-5 5" />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
