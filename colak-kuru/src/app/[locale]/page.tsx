import ScrollAnimator from "@/components/ScrollAnimator";
import { Link } from "@/i18n/routing";
import ImageSlider from "@/components/ImageSlider";
import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomePage() {
  const t = useTranslations("HomePage");
  const tArr = useTranslations("HomePageArrays");

  const practiceAreas = [
    {
      id: "ceza-hukuku",
      title: tArr("practiceAreas.0.title"),
      description: tArr("practiceAreas.0.desc"),
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M16 4L6 10v6c0 6 4.5 10.5 10 12 5.5-1.5 10-6 10-12v-6L16 4z" />
          <path d="M12 16l3 3 5-5" />
        </svg>
      ),
      href: "/hizmetler/ceza-hukuku",
    },
    {
      id: "ticaret-hukuku",
      title: tArr("practiceAreas.1.title"),
      description: tArr("practiceAreas.1.desc"),
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="4" y="10" width="24" height="18" rx="1" />
          <path d="M11 10V8a5 5 0 0110 0v2" />
          <path d="M4 18h24" />
        </svg>
      ),
      href: "/hizmetler/ticaret-hukuku",
    },
    {
      id: "is-hukuku",
      title: tArr("practiceAreas.2.title"),
      description: tArr("practiceAreas.2.desc"),
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="16" cy="10" r="5" />
          <path d="M6 28c0-5.5 4.5-10 10-10s10 4.5 10 10" />
        </svg>
      ),
      href: "/hizmetler/is-hukuku",
    },
    {
      id: "bilisim-hukuku",
      title: tArr("practiceAreas.3.title"),
      description: tArr("practiceAreas.3.desc"),
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="3" y="5" width="26" height="18" rx="2" />
          <path d="M10 27h12M16 23v4" />
          <path d="M10 12l4 4-4 4M17 20h5" />
        </svg>
      ),
      href: "/hizmetler/bilisim-hukuku",
    },
    {
      id: "kvkk",
      title: tArr("practiceAreas.4.title"),
      description: tArr("practiceAreas.4.desc"),
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="6" y="14" width="20" height="14" rx="2" />
          <path d="M10 14v-4a6 6 0 0112 0v4" />
          <circle cx="16" cy="21" r="2" />
        </svg>
      ),
      href: "/hizmetler/kvkk",
    },
  ];

  const blogPosts = [
    {
      slug: tArr("blog.0.slug"),
      date: tArr("blog.0.date"),
      category: tArr("blog.0.category"),
      title: tArr("blog.0.title"),
      excerpt: tArr("blog.0.excerpt"),
    },
    {
      slug: tArr("blog.1.slug"),
      date: tArr("blog.1.date"),
      category: tArr("blog.1.category"),
      title: tArr("blog.1.title"),
      excerpt: tArr("blog.1.excerpt"),
    },
    {
      slug: tArr("blog.2.slug"),
      date: tArr("blog.2.date"),
      category: tArr("blog.2.category"),
      title: tArr("blog.2.title"),
      excerpt: tArr("blog.2.excerpt"),
    },
  ];

  return (
    <>
      <Header />
      <ScrollAnimator />
      <main>
        {/* ─── HERO ──────────────────────────────────────────── */}
        <section className="relative h-screen min-h-[600px] flex items-center bg-[#0D0F1A]">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(184,150,90,1) 1px, transparent 1px), linear-gradient(90deg, rgba(184,150,90,1) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 bg-gradient-to-l from-[#8A8F9B] to-transparent" />

          <div className="container-site relative z-10 pt-20">
            <div className="max-w-3xl">
              <p
                className="section-label mb-6 animate-fade-in"
                style={{ animationDelay: "0.1s", opacity: 0, animation: "fade-in 0.8s 0.1s ease forwards" }}
              >
                {t("heroLocation")}
              </p>

              <h1
                className="font-serif text-[#F0EDE6] mb-6"
                style={{
                  fontSize: "clamp(42px, 6vw, 72px)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: "-0.01em",
                  opacity: 0,
                  animation: "fade-in 0.8s 0.25s ease forwards",
                }}
              >
                {t("heroTitle1")}
                <br />
                <span className="text-[#8A8F9B]">{t("heroTitle2")}</span>
              </h1>

              <p
                className="text-[#A09880] mb-10"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "clamp(15px, 1.8vw, 18px)",
                  lineHeight: 1.75,
                  maxWidth: "520px",
                  opacity: 0,
                  animation: "fade-in 0.8s 0.4s ease forwards",
                }}
              >
                {t("heroSubtitle")}
              </p>

              <div
                className="flex flex-wrap items-center gap-4"
                style={{ opacity: 0, animation: "fade-in 0.8s 0.55s ease forwards" }}
              >
                <Link href="/hizmetler" className="btn-primary">
                  {t("btnServices")}
                </Link>
                <Link href="/iletisim" className="btn-secondary">
                  {t("btnContact")}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 7h10M7 2l5 5-5 5" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <div className="animate-bounce-slow" style={{ color: "rgba(184,150,90,0.6)" }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 7l5 5 5-5" />
              </svg>
            </div>
          </div>

          <div className="absolute left-0 top-1/4 w-px h-32 bg-gradient-to-b from-transparent via-[#8A8F9B] to-transparent opacity-40" />
        </section>

        {/* ─── UZMANLIK ALANLARI ─────────────────────────────────── */}
        <section className="bg-[#F5F4F0] py-24 lg:py-36">
          <div className="container-site">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16 lg:mb-20 animate-on-scroll">
              <div>
                <p className="section-label mb-4" style={{ color: "#8A8F9B" }}>{t("whatWeDo")}</p>
                <h2
                  className="font-serif text-[#1A1A1A]"
                  style={{ fontSize: "clamp(32px, 4.5vw, 58px)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.01em" }}
                >
                  {t("practiceAreas")}
                </h2>
              </div>
              <Link
                href="/hizmetler"
                className="shrink-0 flex items-center gap-2 text-[#8A8F9B] hover:text-[#1A1A1A] transition-colors duration-200 group"
                style={{ fontFamily: "var(--font-inter)", fontSize: "12px", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" }}
              >
                {t("viewAll")}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:translate-x-1 transition-transform duration-200">
                  <path d="M2 7h10M7 2l5 5-5 5" />
                </svg>
              </Link>
            </div>

            {/* Full-width list rows */}
            <div className="border-t border-[rgba(184,150,90,0.3)]">
              {practiceAreas.map((area, i) => (
                <Link
                  key={area.id}
                  href={area.href}
                  className="group flex items-start gap-8 lg:gap-16 py-10 lg:py-12 border-b border-[rgba(184,150,90,0.3)] hover:bg-white transition-colors duration-200 animate-on-scroll px-0"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  {/* Number */}
                  <span
                    className="shrink-0 text-[#C8C4BC] mt-1"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.25em", minWidth: "28px" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Title + description */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-serif text-[#1A1A1A] group-hover:text-[#555] transition-colors duration-200 mb-3"
                      style={{ fontSize: "clamp(20px, 2.2vw, 30px)", fontWeight: 400, lineHeight: 1.2 }}
                    >
                      {area.title}
                    </h3>
                    <p
                      className="text-[#888]"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "14px", lineHeight: 1.8 }}
                    >
                      {area.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div
                    className="shrink-0 self-center opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-[#8A8F9B]"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 10h12M10 4l6 6-6 6" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* ─── HAKKIMIZDA (Kısa) ────────────────────────────── */}
        <section className="bg-[#0D0F1A] py-24 lg:py-36">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="animate-on-scroll">
                <p className="section-label mb-4">{t("aboutLabel")}</p>
                <h2
                  className="font-serif text-[#F0EDE6] mb-6"
                  style={{ fontSize: "clamp(28px, 3.5vw, 46px)", fontWeight: 400, lineHeight: 1.2 }}
                >
                  {t("aboutTitle1")}
                  <br />
                  {t("aboutTitle2")}
                </h2>
                <div className="gold-divider" />
                <p
                  className="text-[#A09880] mb-4 leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "16px", lineHeight: 1.8 }}
                >
                  {t("aboutDesc1")}
                </p>
                <p
                  className="text-[#A09880] mb-10 leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "16px", lineHeight: 1.8 }}
                >
                  {t("aboutDesc2")}
                </p>
                <Link href="/hakkimizda" className="btn-primary">
                  {t("btnAbout")}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 7h10M7 2l5 5-5 5" />
                  </svg>
                </Link>
              </div>

              <div className="animate-on-scroll relative">
                <div className="relative aspect-[4/5] bg-[#1A1C2A] border border-[rgba(184,150,90,0.25)] flex items-center justify-center overflow-hidden">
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
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-[rgba(184,150,90,0.3)]" />
              </div>
            </div>
          </div>
        </section>

        {/* ─── ORTAKLAR ─────────────────────────────────────── */}
        <section className="bg-[#F5F4F0] py-24 lg:py-36">
          <div className="container-site">
            <div className="mb-14 animate-on-scroll">
              <p className="section-label mb-3" style={{ color: "#8A8F9B" }}>
                {t("teamLabel")}
              </p>
              <h2
                className="font-serif text-[#1A1A1A]"
                style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400 }}
              >
                {t("teamTitle")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
              {[
                {
                  name: tArr("team.0.name"),
                  title: tArr("team.0.title"),
                  bio: tArr("team.0.bio"),
                  areas: [tArr("team.0.areas.0"), tArr("team.0.areas.1")],
                },
                {
                  name: tArr("team.1.name"),
                  title: tArr("team.1.title"),
                  bio: tArr("team.1.bio"),
                  areas: [tArr("team.1.areas.0"), tArr("team.1.areas.1")],
                },
              ].map((attorney, i) => (
                <div
                  key={i}
                  className="animate-on-scroll group border border-[rgba(184,150,90,0.2)] hover:border-[#8A8F9B] transition-colors duration-200"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div className="aspect-[3/4] bg-[#E8E6E0] flex items-center justify-center">
                    <div className="text-center text-[#999]">
                      <svg
                        width="48" height="48" viewBox="0 0 48 48"
                        fill="none" stroke="currentColor" strokeWidth="1"
                        className="mx-auto mb-2"
                      >
                        <circle cx="24" cy="18" r="8" />
                        <path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16" />
                      </svg>
                      <p style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.15em" }}>
                        FOTOĞRAF
                      </p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-[#1A1A1A] mb-1" style={{ fontSize: "22px", fontWeight: 400 }}>
                      {attorney.name}
                    </h3>
                    <p
                      className="text-[#8A8F9B] mb-3"
                      style={{
                        fontFamily: "var(--font-inter)", fontSize: "11px",
                        fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase",
                      }}
                    >
                      {attorney.title}
                    </p>
                    <p
                      className="text-[#666] mb-4 leading-relaxed"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}
                    >
                      {attorney.bio}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {attorney.areas.map((a) => (
                        <span
                          key={a}
                          className="text-[#888] border border-[rgba(184,150,90,0.3)] px-3 py-1"
                          style={{ fontFamily: "var(--font-inter)", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase" }}
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                    <Link href="/ekip" className="gold-link" style={{ color: "#8A8F9B" }}>
                      {t("viewProfile")}
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 6h8M6 2l4 4-4 4" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── BLOG ─────────────────────────────────────────── */}
        <section className="bg-[#0D0F1A] py-24 lg:py-36">
          <div className="container-site">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-14 gap-4 animate-on-scroll">
              <div>
                <p className="section-label mb-3">{t("blogLabel")}</p>
                <h2
                  className="font-serif text-[#F0EDE6]"
                  style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400 }}
                >
                  {t("blogTitle")}
                </h2>
              </div>
              <Link href="/blog" className="gold-link shrink-0">
                {t("allArticles")}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 6h8M6 2l4 4-4 4" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[rgba(184,150,90,0.2)]">
              {blogPosts.map((post, i) => (
                <div
                  key={post.slug}
                  className="animate-on-scroll group p-8 border-r border-b border-[rgba(184,150,90,0.2)] hover:bg-[#141620] transition-colors duration-200"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
                    <span
                      className="text-[#8A8F9B]"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}
                    >
                      {post.category}
                    </span>
                    <span className="w-px h-3 bg-[rgba(184,150,90,0.3)]" />
                    <span className="text-[#666]" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
                      {post.date}
                    </span>
                  </div>
                  <h3
                    className="font-serif text-[#F0EDE6] mb-4 group-hover:text-[#B4B8C5] transition-colors"
                    style={{ fontSize: "20px", fontWeight: 400, lineHeight: 1.3 }}
                  >
                    {post.title}
                  </h3>
                  <p
                    className="text-[#7A7A6A] mb-6 leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "14px", lineHeight: 1.7 }}
                  >
                    {post.excerpt}
                  </p>
                  <Link href={`/blog/${post.slug}`} className="gold-link">
                    {t("readMore")}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2 6h8M6 2l4 4-4 4" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA BANNER ────────────────────────────────────── */}
        <section className="bg-[#0A0C14] border-y border-[rgba(184,150,90,0.2)] py-20">
          <div className="container-site">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="animate-on-scroll text-center lg:text-left">
                <h2
                  className="font-serif text-[#F0EDE6] mb-2"
                  style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 400 }}
                >
                  {t("ctaTitle1")}
                  <br />
                  <span className="text-[#8A8F9B]">{t("ctaTitle2")}</span>
                </h2>
              </div>
              <div className="animate-on-scroll shrink-0">
                <Link href="/iletisim" className="btn-gold">
                  {t("ctaBtn")}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 7h10M7 2l5 5-5 5" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
