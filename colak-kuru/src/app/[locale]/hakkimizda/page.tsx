import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";
import { Link } from "@/i18n/routing";
import ImageSlider from "@/components/ImageSlider";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "ÇOLAK & KURU Avukatlık Ortaklığı hakkında — misyonumuz, değerlerimiz ve çalışma yöntemimiz.",
};

import { useTranslations } from "next-intl";

export default function AboutPage() {
  const t = useTranslations("AboutPage");
  const tArr = useTranslations("AboutPageArrays");

  const values = [
    {
      title: tArr("values.0.title"),
      description: tArr("values.0.desc"),
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M14 3L5 8v5c0 5.5 4 9.7 9 11 5-1.3 9-5.5 9-11V8L14 3z" />
          <path d="M10 14l3 3 5-5" />
        </svg>
      ),
    },
    {
      title: tArr("values.1.title"),
      description: tArr("values.1.desc"),
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="14" cy="14" r="10" />
          <path d="M14 9v5l3 3" />
        </svg>
      ),
    },
    {
      title: tArr("values.2.title"),
      description: tArr("values.2.desc"),
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="14" cy="10" r="5" />
          <path d="M5 24c0-5 4-9 9-9s9 4 9 9" />
        </svg>
      ),
    },
    {
      title: tArr("values.3.title"),
      description: tArr("values.3.desc"),
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M4 14h20M14 4l-4 10 4 10M14 4l4 10-4 10" />
        </svg>
      ),
    },
  ];

  const process = [
    {
      step: tArr("process.0.step"),
      title: tArr("process.0.title"),
      description: tArr("process.0.desc"),
    },
    {
      step: tArr("process.1.step"),
      title: tArr("process.1.title"),
      description: tArr("process.1.desc"),
    },
    {
      step: tArr("process.2.step"),
      title: tArr("process.2.title"),
      description: tArr("process.2.desc"),
    },
    {
      step: tArr("process.3.step"),
      title: tArr("process.3.title"),
      description: tArr("process.3.desc"),
    },
  ];

  const whyUs = [
    {
      title: tArr("whyUs.0.title"),
      description: tArr("whyUs.0.desc"),
    },
    {
      title: tArr("whyUs.1.title"),
      description: tArr("whyUs.1.desc"),
    },
    {
      title: tArr("whyUs.2.title"),
      description: tArr("whyUs.2.desc"),
    },
    {
      title: tArr("whyUs.3.title"),
      description: tArr("whyUs.3.desc"),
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
            <Link href="/" className="text-[#666] hover:text-[#8A8F9B] transition-colors">Ana Sayfa</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[#8A8F9B]">{t("breadcrumb")}</span>
          </nav>
        </div>
      </section>

      <main>
        {/* Büromuz Hakkında */}
        <section className="bg-[#F5F4F0] py-24 lg:py-36">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="animate-on-scroll">
                <p className="section-label mb-4" style={{ color: "#8A8F9B" }}>{t("label")}</p>
                <h2
                  className="font-serif text-[#1A1A1A] mb-6"
                  style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 400, lineHeight: 1.2 }}
                >
                  {t("heading1")}
                  <br />
                  {t("heading2")}
                </h2>
                <div className="w-10 h-px bg-[#8A8F9B] mb-8" />
                <div className="space-y-4 text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.8 }}>
                  <p>{t("p1")}</p>
                  <p>{t("p2")}</p>
                  <p>{t("p3")}</p>
                </div>
              </div>
              <div className="animate-on-scroll">
                <div className="relative aspect-[4/3] bg-[#E8E6E0] border border-[rgba(184,150,90,0.2)] flex items-center justify-center overflow-hidden">
                  <ImageSlider
                    images={[
                      { src: "/images/slide_anitkabir_gece.jpg", alt: "Anıtkabir - Ankara" },
                      { src: "/images/slide_atakule.jpg", alt: "Atakule - Ankara" },
                      { src: "/images/slide_kars_kalesi.jpg", alt: "Kars Kalesi" },
                      { src: "/images/slide_safranbolu.jpg", alt: "Safranbolu" },
                      { src: "/images/slide_izmir_skyline.jpg", alt: "İzmir Skyline" },
                    ]}
                    intervalDelay={5000}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Misyon & Değerler */}
        <section className="bg-[#0D0F1A] py-24 lg:py-36">
          <div className="container-site">
            <div className="text-center mb-16 animate-on-scroll">
              <p className="section-label mb-4">{t("missionLabel")}</p>
              <h2
                className="font-serif text-[#F0EDE6]"
                style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400 }}
              >
                {t("missionTitle")}
              </h2>
              <p
                className="text-[#7A7A6A] mt-4 max-w-xl mx-auto"
                style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.7 }}
              >
                {t("missionDesc")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-[rgba(184,150,90,0.2)]">
              {values.map((val, i) => (
                <div
                  key={val.title}
                  className="animate-on-scroll p-10 border-b border-r border-[rgba(184,150,90,0.2)] hover:bg-[#141620] transition-colors"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="text-[#8A8F9B] mb-5">{val.icon}</div>
                  <h3
                    className="font-serif text-[#F0EDE6] mb-3"
                    style={{ fontSize: "22px", fontWeight: 400 }}
                  >
                    {val.title}
                  </h3>
                  <p
                    className="text-[#7A7A6A] leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "14px", lineHeight: 1.75 }}
                  >
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Neden Çolak & Kuru */}
        <section className="bg-[#F5F4F0] py-24 lg:py-36">
          <div className="container-site">
            <div className="mb-14 animate-on-scroll">
              <p className="section-label mb-4" style={{ color: "#8A8F9B" }}>{t("whyLabel")}</p>
              <h2
                className="font-serif text-[#1A1A1A]"
                style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400 }}
              >
                {t("whyTitle")}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {whyUs.map((item, i) => (
                <div
                  key={item.title}
                  className="animate-on-scroll flex gap-5 p-8 border border-[rgba(184,150,90,0.2)] hover:border-[#8A8F9B] transition-colors bg-white"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="mt-1 shrink-0 w-8 h-8 border border-[#8A8F9B] flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#8A8F9B]" />
                  </div>
                  <div>
                    <h3
                      className="font-serif text-[#1A1A1A] mb-2"
                      style={{ fontSize: "20px", fontWeight: 400 }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-[#555] leading-relaxed"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "14px", lineHeight: 1.7 }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Çalışma Yöntemi */}
        <section className="bg-[#0D0F1A] py-24 lg:py-36">
          <div className="container-site">
            <div className="text-center mb-16 animate-on-scroll">
              <p className="section-label mb-4">{t("processLabel")}</p>
              <h2
                className="font-serif text-[#F0EDE6]"
                style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400 }}
              >
                {t("processTitle")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[rgba(184,150,90,0.2)]">
              {process.map((step, i) => (
                <div
                  key={step.step}
                  className="animate-on-scroll p-8 border-r border-[rgba(184,150,90,0.2)] relative"
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  <div
                    className="font-serif text-[#8A8F9B] mb-4"
                    style={{ fontSize: "48px", fontWeight: 300, lineHeight: 1, opacity: 0.5 }}
                  >
                    {step.step}
                  </div>
                  <h3
                    className="font-serif text-[#F0EDE6] mb-3"
                    style={{ fontSize: "20px", fontWeight: 400 }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-[#7A7A6A] leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "13px", lineHeight: 1.7 }}
                  >
                    {step.description}
                  </p>
                  {i < process.length - 1 && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-[#8A8F9B] hidden lg:block z-10">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 6h8M6 2l4 4-4 4" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Etik İlkeler */}
        <section className="bg-[#F5F4F0] py-20 border-b border-[rgba(184,150,90,0.15)]">
          <div className="container-site">
            <div className="max-w-2xl mx-auto text-center animate-on-scroll">
              <p className="section-label mb-4" style={{ color: "#8A8F9B" }}>{t("ethicsLabel")}</p>
              <h2
                className="font-serif text-[#1A1A1A] mb-6"
                style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 400 }}
              >
                {t("ethicsTitle")}
              </h2>
              <div className="w-10 h-px bg-[#8A8F9B] mx-auto mb-6" />
              <p
                className="text-[#555] leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.8 }}
              >
                {t("ethicsDesc")}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
