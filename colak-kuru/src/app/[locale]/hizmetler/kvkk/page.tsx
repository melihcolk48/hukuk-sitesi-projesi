import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const metadata: Metadata = {
  title: "KVKK & Veri Koruma | Hizmetlerimiz",
  description: "ÇOLAK & KURU Avukatlık Ortaklığı KVKK ve Veri Koruma Danışmanlığı Hizmetleri.",
};

export default function KVKKServicePage() {
  const t = useTranslations("KVKKServicePage");
  const tCommon = useTranslations("Common");

  return (
    <>
      <Header />

      <section className="bg-[#0D0F1A] pt-36 pb-20 border-b border-[rgba(184,150,90,0.15)]">
        <div className="container-site">
          <p className="section-label mb-4">{t("label")}</p>
          <h1
            className="font-serif text-[#F0EDE6]"
            style={{ fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 400 }}
          >
            {t("heading")}
          </h1>
          <nav className="flex items-center gap-2 mt-4" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            <Link href="/" className="text-[#666] hover:text-[#8A8F9B] transition-colors">{tCommon("home")}</Link>
            <span className="text-[#444]">/</span>
            <Link href="/hizmetler" className="text-[#666] hover:text-[#8A8F9B] transition-colors">{t("breadcrumb")}</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[#8A8F9B]">{t("heading")}</span>
          </nav>
        </div>
      </section>

      <main className="bg-[#F5F4F0] py-16 lg:py-24">
        <div className="container-site max-w-4xl">
          <div className="bg-white border border-[rgba(184,150,90,0.15)] p-8 lg:p-14">
            
            <h2 className="font-serif text-[#1A1A1A] mb-4" style={{ fontSize: "32px", fontWeight: 400 }}>
              {t("heading")}
            </h2>
            <div className="w-16 h-px bg-[#8A8F9B] mb-8" />

            <div className="text-[#444] space-y-6 leading-relaxed" style={{ fontFamily: "var(--font-inter)", fontSize: "16px", lineHeight: 1.8 }}>
              <p>
                {t("description")}
              </p>
              <p>
                {t("description2")}
              </p>
            </div>

            <h3 className="text-[#8A8F9B] mt-12 mb-6" style={{ fontFamily: "var(--font-inter)", fontSize: "13px", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              {t("itemsLabel")}
            </h3>

            <ul className="space-y-4 mb-12">
              {[0, 1, 2, 3, 4, 5].map((i) => {
                try {
                  const item = t(`items.${i}`);
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8A8F9B] shrink-0" />
                      <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.6 }}>
                        {item}
                      </span>
                    </li>
                  );
                } catch (e) {
                  return null;
                }
              })}
            </ul>

            {/* Bu kutu özellikle kullanıcının aydınlatma metnine erişimini kolaylaştırmak için eklendi */}
            <div className="bg-[#F9F8F6] border-l-4 border-[#8A8F9B] p-6 mb-12">
              <h4 className="font-serif text-[#1A1A1A] mb-2" style={{ fontSize: "20px", fontWeight: 400 }}>
                {t("disclosureTitle")}
              </h4>
              <p className="text-[#666] mb-4" style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}>
                {t("disclosureDesc")}
              </p>
              <Link href="/kvkk-aydinlatma-metni" className="text-[#8A8F9B] hover:text-[#1A1A1A] transition-colors font-medium" style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}>
                {t("disclosureBtn")}
              </Link>
            </div>

            <Link href="/iletisim" className="gold-link inline-flex">
              {t("ctaBtn")}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 7h10M7 2l5 5-5 5" />
              </svg>
            </Link>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
