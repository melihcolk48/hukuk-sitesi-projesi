"use client";

import { useState } from "react";
import { Link } from "@/i18n/routing";

type BlogPost = {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
};

type Props = {
  posts: BlogPost[];
  categories: string[];
  allLabel: string;
  readMoreLabel: string;
};

export default function BlogList({ posts, categories, allLabel, readMoreLabel }: Props) {
  const [active, setActive] = useState(allLabel);

  const filtered = active === allLabel
    ? posts
    : posts.filter((p) => p.category === active);

  return (
    <>
      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-14">
        {[allLabel, ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 border transition-colors ${
              active === cat
                ? "border-[#8A8F9B] bg-[#8A8F9B] text-[#0D0F1A]"
                : "border-[rgba(184,150,90,0.3)] text-[#555] hover:border-[#8A8F9B] hover:text-[#8A8F9B]"
            }`}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog grid */}
      {filtered.length === 0 ? (
        <p
          className="text-[#888] text-center py-16"
          style={{ fontFamily: "var(--font-inter)", fontSize: "15px" }}
        >
          Bu kategoride makale bulunmamaktadır.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-[rgba(184,150,90,0.2)]">
          {filtered.map((post, i) => (
            <div
              key={post.slug}
              className="animate-on-scroll group border-r border-b border-[rgba(184,150,90,0.2)] bg-white hover:bg-[#FDFCF8] transition-colors duration-200"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Category + date */}
              <div className="px-8 pt-8 pb-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
                  <span
                    className="text-[#8A8F9B]"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    {post.category}
                  </span>
                  <span className="w-px h-3 bg-[rgba(184,150,90,0.3)]" />
                  <span className="text-[#999]" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
                    {post.date}
                  </span>
                  <span className="w-px h-3 bg-[rgba(184,150,90,0.3)]" />
                  <span className="text-[#999]" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
                    {post.readTime}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="px-8 pb-8">
                <h2
                  className="font-serif text-[#1A1A1A] mb-4 group-hover:text-[#8A8F9B] transition-colors"
                  style={{ fontSize: "20px", fontWeight: 400, lineHeight: 1.35 }}
                >
                  {post.title}
                </h2>
                <p
                  className="text-[#666] mb-6 leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "14px", lineHeight: 1.75 }}
                >
                  {post.excerpt}
                </p>
                <Link href={`/blog/${post.slug}`} className="gold-link" style={{ color: "#8A8F9B" }}>
                  {readMoreLabel}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 6h8M6 2l4 4-4 4" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
