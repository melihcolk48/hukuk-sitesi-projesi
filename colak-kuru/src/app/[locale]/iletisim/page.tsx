import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Link } from "@/i18n/routing";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "ÇOLAK & KURU Avukatlık Ortaklığı ile iletişime geçin. Ankara'daki ofisimizi arayın veya form aracılığıyla mesaj gönderin.",
};

import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("ContactPage");
  const tCommon = useTranslations("Common");

  return (
    <>
      <Header />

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
        <div className="container-site py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 lg:gap-24">
            {/* Sol: Bilgiler */}
            <div>
              <div className="mb-10">
                <p
                  className="font-serif text-[#1A1A1A] mb-1"
                  style={{ fontSize: "clamp(22px, 3vw, 28px)", fontWeight: 400 }}
                >
                  {t("firmTitle")}
                </p>
                <p
                  className="text-[#8A8F9B]"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase" }}
                >
                  {t("firmDesc")}
                </p>
              </div>

              <div className="space-y-8 mb-10">
                {[
                  {
                    label: t("addressLabel"),
                    content: (
                      <address className="not-italic text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}>
                        Kızılay Mahallesi, Atatürk Bulvarı No:XX<br />
                        Çankaya, Ankara 06420
                      </address>
                    ),
                  },
                  {
                    label: t("phoneLabel"),
                    content: (
                      <a
                        href="tel:+903121234567"
                        className="text-[#444] hover:text-[#8A8F9B] transition-colors"
                        style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}
                      >
                        +90 312 123 45 67
                      </a>
                    ),
                  },
                  {
                    label: t("emailLabel"),
                    content: (
                      <a
                        href="mailto:info@colakkuru.av.tr"
                        className="text-[#444] hover:text-[#8A8F9B] transition-colors"
                        style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}
                      >
                        info@colakkuru.av.tr
                      </a>
                    ),
                  },
                  {
                    label: t("hoursLabel"),
                    content: (
                      <p className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}>
                        {t("hoursDescLine1")}<br />
                        {t("hoursDescLine2")}
                      </p>
                    ),
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <p
                      className="text-[#8A8F9B] mb-2"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase" }}
                    >
                      {item.label}
                    </p>
                    {item.content}
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="aspect-video bg-[#E8E6E0] border border-[rgba(184,150,90,0.2)] flex items-center justify-center">
                <div className="text-center text-[#999]">
                  <svg
                    width="32" height="32" viewBox="0 0 32 32"
                    fill="none" stroke="currentColor" strokeWidth="1.2"
                    className="mx-auto mb-2"
                  >
                    <path d="M16 3C10.5 3 6 7.5 6 13c0 7.5 10 16 10 16s10-8.5 10-16c0-5.5-4.5-10-10-10z" />
                    <circle cx="16" cy="13" r="3" />
                  </svg>
                  <p style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.15em" }}>
                    {t("mapLabel")}
                  </p>
                </div>
              </div>
            </div>

            {/* Sağ: Form */}
            <div>
              <h2
                className="font-serif text-[#1A1A1A] mb-2"
                style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 400 }}
              >
                {t("formTitle")}
              </h2>
              <p
                className="text-[#666] mb-8"
                style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}
              >
                {t("formDesc")}
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
