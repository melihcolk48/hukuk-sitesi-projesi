import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const metadata: Metadata = {
  title: "Ticaret & Şirketler Hukuku | Hizmetlerimiz",
  description: "ÇOLAK & KURU Avukatlık Ortaklığı Ticaret ve Şirketler Hukuku hizmetleri.",
};

export default function TicaretHukukuPage() {
  const tCommon = useTranslations("Common");
  const tData = useTranslations("ServicesData");
  const service = {
    title: tData("1.title"),
    fullDescription: tData("1.fullDescription"),
    items: [0, 1, 2, 3, 4, 5].map((j) => tData(`1.items.${j}`)),
  };

  return (
    <>
      <Header />
      <section className="bg-[#0D0F1A] pt-36 pb-20 border-b border-[rgba(184,150,90,0.15)]">
        <div className="container-site">
          <p className="section-label mb-4">Hizmetlerimiz</p>
          <h1 className="font-serif text-[#F0EDE6]" style={{ fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 400 }}>
            {service.title}
          </h1>
          <nav className="flex items-center gap-2 mt-4" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            <Link href="/" className="text-[#666] hover:text-[#B8965A] transition-colors">{tCommon("home")}</Link>
            <span className="text-[#444]">/</span>
            <Link href="/hizmetler" className="text-[#666] hover:text-[#B8965A] transition-colors">Hizmetler</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[#B8965A]">{service.title}</span>
          </nav>
        </div>
      </section>

      <main className="bg-[#F5F4F0] py-16 lg:py-24">
        <div className="container-site max-w-4xl">
          <div className="bg-white border border-[rgba(184,150,90,0.15)] p-8 lg:p-14">
            <h2 className="font-serif text-[#1A1A1A] mb-4" style={{ fontSize: "32px", fontWeight: 400 }}>
              {service.title}
            </h2>
            <div className="w-16 h-px bg-[#B8965A] mb-8" />
            <p className="text-[#444] mb-10 leading-relaxed" style={{ fontFamily: "var(--font-inter)", fontSize: "16px", lineHeight: 1.8 }}>
              {service.fullDescription}
            </p>
            <h3 className="text-[#888] mb-6" style={{ fontFamily: "var(--font-inter)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Bu Alanda Sunduklarımız
            </h3>
            <ul className="space-y-4 mb-12">
              {service.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B8965A] shrink-0" />
                  <span className="text-[#444]" style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.6 }}>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/iletisim" className="gold-link inline-flex">
              Bu Konuda Danışmanlık Alın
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
