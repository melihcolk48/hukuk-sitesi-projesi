import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";
import BlogList from "@/components/BlogList";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const metadata: Metadata = {
  title: "Blog — Hukuki Gündem",
  description:
    "ÇOLAK & KURU Avukatlık Ortaklığı hukuki makaleleri ve güncel hukuk değerlendirmeleri.",
};

export default function BlogPage() {
  const t = useTranslations("BlogPage");
  const tData = useTranslations("BlogData");

  const blogPosts = [0, 1, 2].map(i => ({
    slug: tData(`${i}.slug`),
    category: tData(`${i}.category`),
    date: tData(`${i}.date`),
    readTime: tData(`${i}.readTime`),
    title: tData(`${i}.title`),
    excerpt: tData(`${i}.excerpt`),
  }));

  // Derive unique categories from posts (preserving order of first appearance)
  const categories = Array.from(new Set(blogPosts.map(p => p.category)));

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
            <Link href="/" className="text-[#666] hover:text-[#8A8F9B] transition-colors">{t("home")}</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[#8A8F9B]">{t("breadcrumb")}</span>
          </nav>
        </div>
      </section>

      <main className="bg-[#F5F4F0] py-20 lg:py-28">
        <div className="container-site">
          <BlogList
            posts={blogPosts}
            categories={categories}
            allLabel={t("filterAll")}
            readMoreLabel={t("readMore")}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
