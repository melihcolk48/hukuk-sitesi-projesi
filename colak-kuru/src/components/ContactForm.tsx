"use client";

import { useState } from "react";

import { useTranslations } from "next-intl";

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function ContactForm() {
  const t = useTranslations("ContactForm");
  const tArr = useTranslations("ContactFormArrays");

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Derive subjects dynamically from JSON array
  const subjects = [
    tArr("subjects.0"),
    tArr("subjects.1"),
    tArr("subjects.2"),
    tArr("subjects.3"),
    tArr("subjects.4"),
    tArr("subjects.5"),
  ];

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = t("nameErr");
    if (!form.email.trim()) {
      e.email = t("emailErr1");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = t("emailErr2");
    }
    if (!form.subject) e.subject = t("subjectErr");
    if (!form.message.trim()) {
      e.message = t("messageErr1");
    } else if (form.message.trim().length < 30) {
      e.message = t("messageErr2");
    }
    if (!form.consent) e.consent = t("consentErr");
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  if (submitted) {
    return (
      <div className="border border-[#8A8F9B] bg-[#8A8F9B]/5 p-10 text-center">
        <div className="w-12 h-12 border border-[#8A8F9B] flex items-center justify-center mx-auto mb-5">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#8A8F9B" strokeWidth="1.5">
            <path d="M4 10l4 4 8-8" />
          </svg>
        </div>
        <h3
          className="font-serif text-[#1A1A1A] mb-2"
          style={{ fontSize: "24px", fontWeight: 400 }}
        >
          {t("successTitle")}
        </h3>
        <p
          className="text-[#555]"
          style={{ fontFamily: "var(--font-inter)", fontSize: "15px", lineHeight: 1.7 }}
        >
          {t("successDesc")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Ad Soyad */}
      <div>
        <label className="form-label">{t("name")}</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className={`form-input ${errors.name ? "error" : ""}`}
          placeholder={t("namePlaceholder")}
        />
        {errors.name && (
          <p className="mt-1 text-red-600" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            {errors.name}
          </p>
        )}
      </div>

      {/* E-posta + Telefon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="form-label">{t("email")}</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={`form-input ${errors.email ? "error" : ""}`}
            placeholder={t("emailPlaceholder")}
          />
          {errors.email && (
            <p className="mt-1 text-red-600" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label className="form-label">{t("phone")}</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="form-input"
            placeholder={t("phonePlaceholder")}
          />
        </div>
      </div>

      {/* Konu */}
      <div>
        <label className="form-label">{t("subject")}</label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className={`form-input ${errors.subject ? "error" : ""}`}
          style={{ cursor: "pointer" }}
        >
          <option value="">{t("subjectPlaceholder")}</option>
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.subject && (
          <p className="mt-1 text-red-600" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            {errors.subject}
          </p>
        )}
      </div>

      {/* Mesaj */}
      <div>
        <label className="form-label">{t("message")}</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          className={`form-input resize-none ${errors.message ? "error" : ""}`}
          placeholder={t("messagePlaceholder")}
        />
        {errors.message && (
          <p className="mt-1 text-red-600" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            {errors.message}
          </p>
        )}
      </div>

      {/* Onay */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={handleChange}
            className="mt-0.5 w-4 h-4 accent-[#8A8F9B] shrink-0"
          />
          <span
            className="text-[#555] leading-relaxed"
            style={{ fontFamily: "var(--font-inter)", fontSize: "13px" }}
          >
            {t("consentText")}
            <a href="/kvkk-aydinlatma-metni" className="text-[#8A8F9B] hover:underline" target="_blank">
              {t("consentLink")}
            </a>
            {t("consentText2")}
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-red-600" style={{ fontFamily: "var(--font-inter)", fontSize: "12px" }}>
            {errors.consent}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-gold w-full justify-center disabled:opacity-60"
        style={{ marginTop: "0.5rem" }}
      >
        {loading ? t("btnLoading") : t("btnSubmit")}
        {!loading && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 7h10M7 2l5 5-5 5" />
          </svg>
        )}
      </button>
    </form>
  );
}
