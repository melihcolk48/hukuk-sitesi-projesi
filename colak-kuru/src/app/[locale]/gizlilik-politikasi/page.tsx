import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "ÇOLAK & KURU Avukatlık Ortaklığı Gizlilik Politikası",
};

export default function PrivacyPage() {
  const t = useTranslations("PrivacyPage");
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
              {t("lastUpdate")}
            </p>

            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="mb-10 last:mb-0">
                <h2>{t(`sections.${i}.h`)}</h2>
                <p>{t(`sections.${i}.p`)}</p>
                
                {/* List items if they exist */}
                {[0, 1, 2, 3, 4, 5, 6].map((j) => {
                  try {
                    const item = t(`sections.${i}.list.${j}`);
                    if (j === 0) return (
                      <ul key={j} className="space-y-2 my-4">
                        <li className="flex items-start gap-3">
                          <span className="mt-2 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
                          <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}>{item}</span>
                        </li>
                        {[1, 2, 3, 4, 5, 6].map(k => {
                           try {
                             return (
                               <li key={k} className="flex items-start gap-3">
                                 <span className="mt-2 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
                                 <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}>{t(`sections.${i}.list.${k}`)}</span>
                               </li>
                             )
                           } catch (e) { return null }
                        })}
                      </ul>
                    )
                    return null;
                  } catch (e) { return null }
                })}

                {/* Contact info if it exists (Section 7 is index 6) */}
                {i === 6 && (
                  <p>
                    <br />
                    <strong>E-posta:</strong> {t("sections.6.contact.email")}
                    <br />
                    <strong>Adres:</strong> {t("sections.6.contact.address")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
