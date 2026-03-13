import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "ÇOLAK & KURU Avukatlık Ortaklığı'nın sunduğu hukuki hizmetler: Ceza, Ticaret, İş, Bilişim hukuku ve KVKK danışmanlığı.",
};

export default function ServicesPage() {
  const t = useTranslations("ServicesPage");
  const tData = useTranslations("ServicesData");
  const tCommon = useTranslations("Common");

  // Reconstruct services array from translated data
  const services = [0, 1, 2, 3, 4].map((i) => ({
    id: tData(`${i}.id`),
    title: tData(`${i}.title`),
    fullDescription: tData(`${i}.fullDescription`),
    items: [0, 1, 2, 3, 4, 5].map((j) => {
      try {
        return tData(`${i}.items.${j}`);
      } catch (e) {
        return null;
      }
    }).filter(item => item !== null),
  }));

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

      <main className="bg-[#F5F4F0]">
        <div className="container-site">
          <div className="flex gap-16 py-20">
            {/* Sticky sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-28">
                <p
                  className="text-[#888] mb-4"
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  {t("sidebarLabel")}
                </p>
                <nav className="space-y-1">
                  {services.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block py-2.5 px-3 text-[#555] hover:text-[#8A8F9B] hover:bg-white transition-all border-l-2 border-transparent hover:border-[#8A8F9B]"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Content */}
            <div className="flex-1 min-w-0 space-y-20">
              {services.map((service) => (
                <div
                  key={service.id}
                  id={service.id}
                  className="animate-on-scroll scroll-mt-32"
                >
                  <h2
                    className="font-serif text-[#1A1A1A] mb-3"
                    style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 400 }}
                  >
                    {service.title}
                  </h2>
                  <div className="w-12 h-px bg-[#8A8F9B] mb-6" />

                  <p
                    className="text-[#444] mb-6 leading-relaxed"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "16px", lineHeight: 1.8 }}
                  >
                    {service.fullDescription}
                  </p>

                  <p
                    className="text-[#888] mb-4"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "11px",
                      fontWeight: 500,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    {t("itemsLabel")}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
                        <span
                          className="text-[#444]"
                          style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.6 }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/iletisim" className="gold-link" style={{ color: "#8A8F9B" }}>
                    {t("ctaBtn")}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2 6h8M6 2l4 4-4 4" />
                    </svg>
                  </Link>

                  <div className="mt-16 border-b border-[rgba(184,150,90,0.2)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
