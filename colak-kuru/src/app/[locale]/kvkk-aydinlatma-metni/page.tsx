import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "ÇOLAK & KURU Avukatlık Ortaklığı KVKK Aydınlatma Metni",
};

export default function KVKKPage() {
  const t = useTranslations("KVKKDisclosurePage");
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
            {t("title")}
          </h1>
          <nav className="flex items-center gap-2 mt-4" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            <Link href="/" className="text-[#666] hover:text-[#8A8F9B] transition-colors">{tCommon("home")}</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[#8A8F9B]">{t("breadcrumb")}</span>
          </nav>
        </div>
      </section>

      <main className="bg-[#F5F4F0] py-16 lg:py-24">
        <div className="container-site max-w-3xl">
          <div className="bg-white border border-[rgba(184,150,90,0.15)] p-8 lg:p-12 prose-legal">
            <p className="text-[#888] mb-8" style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}>
              {t("date")}
            </p>

            <h2>{t("h2_1")}</h2>
            <p>
              {t("p2_1")}
            </p>
            <p>
              <strong>Adres:</strong> Kızılay Mahallesi, Atatürk Bulvarı No:XX, Çankaya / Ankara
              <br />
              <strong>E-posta:</strong> kvkk@colakkuru.av.tr
            </p>

            <h2>{t("h2_2")}</h2>
            <p>
              {t("p2_2")}
            </p>
            <ul className="space-y-3 my-4">
              {[0, 1, 2, 3].map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
                  <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}>
                    <strong>{t(`purposes.${i}.p`)}</strong> — {t(`purposes.${i}.l`)}
                  </span>
                </li>
              ))}
            </ul>

            <h2>{t("h2_3")}</h2>
            <ul className="space-y-2 my-4">
              {[0, 1, 2, 3].map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
                  <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}>{t(`categories.${i}`)}</span>
                </li>
              ))}
            </ul>

            <h2>{t("h2_4")}</h2>
            <p>
              {t("p2_4")}
            </p>

            <h2>{t("h2_5")}</h2>
            <p>
              {t("p2_5")}
            </p>

            <h2>{t("h2_6")}</h2>
            <p>{t("p2_6")}</p>
            <ul className="space-y-2 my-4">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
                  <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}>{t(`rights.${i}`)}</span>
                </li>
              ))}
            </ul>

            <h2>{t("h2_7")}</h2>
            <p>
              {t("p2_7")}
            </p>
            <ul className="space-y-2 my-4">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
                  <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}>{t(`methods.${i}`)}</span>
                </li>
              ))}
            </ul>
            <p>
              {t("p_final")}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
