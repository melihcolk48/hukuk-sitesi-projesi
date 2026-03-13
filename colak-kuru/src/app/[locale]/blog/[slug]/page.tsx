import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ slug: string; locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const tData = await getTranslations({ locale, namespace: "BlogData" });

  // Find post in translated data
  let post = null;
  for (let i = 0; i < 3; i++) {
    if (tData(`${i}.slug`) === slug) {
      post = {
        title: tData(`${i}.title`),
        excerpt: tData(`${i}.excerpt`),
      };
      break;
    }
  }

  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          className="font-serif text-[#1A1A1A] mt-10 mb-4"
          style={{ fontSize: "clamp(22px, 2.5vw, 28px)", fontWeight: 400 }}
        >
          {line.replace("## ", "")}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={i}
          className="font-serif text-[#1A1A1A] mt-8 mb-3"
          style={{ fontSize: "clamp(18px, 2vw, 22px)", fontWeight: 400 }}
        >
          {line.replace("### ", "")}
        </h3>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={i}
          className="border-l-2 border-[#8A8F9B] pl-6 my-8"
          style={{ fontFamily: "var(--font-cormorant)", fontSize: "18px", fontStyle: "italic", color: "#555" }}
        >
          {line.replace("> ", "").replace(/\*\*(.*?)\*\*/g, "$1")}
        </blockquote>
      );
    } else if (/^\d+\. /.test(line)) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        listItems.push(lines[i].replace(/^\d+\. /, ""));
        i++;
      }
      elements.push(
        <ol key={i} className="space-y-2 my-5 pl-5 list-decimal">
          {listItems.map((item, j) => (
            <li
              key={j}
              className="text-[#444]"
              style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.75 }}
            >
              {item}
            </li>
          ))}
        </ol>
      );
      continue;
    } else if (line.startsWith("- ")) {
      const listItems: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        listItems.push(lines[i].replace("- ", ""));
        i++;
      }
      elements.push(
        <ul key={i} className="space-y-2 my-5">
          {listItems.map((item, j) => (
            <li key={j} className="flex items-start gap-3">
              <span className="mt-2 w-1 h-1 rounded-full bg-[#8A8F9B] shrink-0" />
              <span
                className="text-[#444]"
                style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.75 }}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      );
      continue;
    } else if (line.trim() !== "") {
      elements.push(
        <p
          key={i}
          className="text-[#444] mb-5"
          style={{ fontFamily: "var(--font-inter)", fontSize: "16px", lineHeight: 1.85 }}
        >
          {line}
        </p>
      );
    }

    i++;
  }

  return <>{elements}</>;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug, locale } = await params;
  const t = await getTranslations({ locale, namespace: "BlogPage" });
  const tData = await getTranslations({ locale, namespace: "BlogData" });

  let post = null;
  let allPosts = [];
  for (let i = 0; i < 3; i++) {
    const p = {
      slug: tData(`${i}.slug`),
      category: tData(`${i}.category`),
      date: tData(`${i}.date`),
      readTime: tData(`${i}.readTime`),
      title: tData(`${i}.title`),
      excerpt: tData(`${i}.excerpt`),
      content: tData(`${i}.content`),
      author: "ÇOLAK & KURU Avukatlık Ortaklığı"
    };
    allPosts.push(p);
    if (p.slug === slug) post = p;
  }

  if (!post) notFound();

  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Header />

      {/* Article header */}
      <section className="bg-[#0D0F1A] pt-36 pb-16 border-b border-[rgba(184,150,90,0.15)]">
        <div className="container-site max-w-3xl">
          <nav className="flex items-center gap-2 mb-8" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            <Link href="/" className="text-[#666] hover:text-[#8A8F9B] transition-colors">{t("breadcrumb")}</Link>
            <span className="text-[#444]">/</span>
            <Link href="/blog" className="text-[#666] hover:text-[#8A8F9B] transition-colors">Blog</Link>
            <span className="text-[#444]">/</span>
            <span className="text-[#8A8F9B]">{post.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-6">
            <span
              className="text-[#8A8F9B]"
              style={{ fontFamily: "var(--font-inter)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}
            >
              {post.category}
            </span>
            <span className="w-px h-4 bg-[rgba(184,150,90,0.3)]" />
            <span className="text-[#666]" style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}>{post.date}</span>
            <span className="w-px h-4 bg-[rgba(184,150,90,0.3)]" />
            <span className="text-[#666]" style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}>{post.readTime}</span>
          </div>

          <h1
            className="font-serif text-[#F0EDE6]"
            style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 400, lineHeight: 1.15 }}
          >
            {post.title}
          </h1>

          <div className="mt-8 flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full bg-[#1A1C2A] border border-[rgba(184,150,90,0.3)] flex items-center justify-center"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#8A8F9B" strokeWidth="1.2">
                <circle cx="7" cy="5" r="3" />
                <path d="M1 13c0-3.3 2.7-6 6-6s6 2.7 6 6" />
              </svg>
            </div>
            <span className="text-[#9A9A8A]" style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}>
              {post.author}
            </span>
          </div>
        </div>
      </section>

      <main className="bg-[#F5F4F0]">
        <div className="container-site py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-16">
            {/* Article content */}
            <article>
              <div className="bg-white border border-[rgba(184,150,90,0.15)] p-8 lg:p-12">
                {renderContent(post.content)}
              </div>

              {/* Social share */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span
                  className="text-[#888]"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}
                >
                  {t("share")}
                </span>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#"
                    className="flex items-center gap-2 text-[#555] hover:text-[#8A8F9B] transition-colors border border-[rgba(184,150,90,0.25)] px-4 py-2 hover:border-[#8A8F9B]"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-[#555] hover:text-[#8A8F9B] transition-colors border border-[rgba(184,150,90,0.25)] px-4 py-2 hover:border-[#8A8F9B]"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}
                  >
                    X / Twitter
                  </a>
                </div>
              </div>

              {/* CTA box */}
              <div className="mt-10 p-8 bg-[#0D0F1A] border border-[rgba(184,150,90,0.25)]">
                <h3
                  className="font-serif text-[#F0EDE6] mb-2"
                  style={{ fontSize: "22px", fontWeight: 400 }}
                >
                  {t("ctaTitle")}
                </h3>
                <p className="text-[#7A7A6A] mb-5" style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}>
                  {t("ctaText")}
                </p>
                <Link href="/iletisim" className="btn-primary">
                  {t("ctaButton")}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 6h8M6 2l4 4-4 4" />
                  </svg>
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside>
              <div className="sticky top-28 space-y-8">
                {/* Category */}
                <div className="border border-[rgba(184,150,90,0.2)] p-6 bg-white">
                  <p
                    className="text-[#8A8F9B] mb-4"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase" }}
                  >
                    {t("categoryLabel")}
                  </p>
                  <p className="font-serif text-[#1A1A1A]" style={{ fontSize: "18px" }}>{post.category}</p>
                </div>

                {/* Related */}
                {related.length > 0 && (
                  <div className="border border-[rgba(184,150,90,0.2)] p-6 bg-white">
                    <p
                      className="text-[#8A8F9B] mb-5"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase" }}
                    >
                      {t("relatedArticles")}
                    </p>
                    <div className="space-y-5">
                      {related.map((r) => (
                        <div key={r.slug} className="border-b border-[rgba(184,150,90,0.15)] pb-5 last:border-0 last:pb-0">
                          <p
                            className="text-[#8A8F9B] mb-1"
                            style={{ fontFamily: "var(--font-inter)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase" }}
                          >
                            {r.category}
                          </p>
                          <Link
                            href={`/blog/${r.slug}`}
                            className="font-serif text-[#1A1A1A] hover:text-[#8A8F9B] transition-colors"
                            style={{ fontSize: "16px", fontWeight: 400, lineHeight: 1.4 }}
                          >
                            {r.title}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
