"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, KeyRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { AuthShell } from "@/components/common/AuthShell";
import { requestPasswordReset } from "@/lib/auth";

export function ForgotPasswordPage({ locale }: { locale: string }) {
  const t = useTranslations("forgotPassword");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await requestPasswordReset(email);
      setSuccess(locale === "vi" ? response.message : t("success"));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      locale={locale}
      icon={<KeyRound size={18} />}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <form className="login-form" onSubmit={submit}>
        <label htmlFor="reset-email">{t("email")}</label>
        <input
          id="reset-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t("emailPlaceholder")}
          autoComplete="email"
          required
        />

        {error && <p className="form-error" role="alert">{error}</p>}
        {success && <p className="form-success" role="status">{success}</p>}

        <button className="button button-primary login-submit" type="submit" disabled={loading}>
          {loading ? t("loading") : t("submit")}
          <ArrowRight size={17} />
        </button>
      </form>

      <div className="auth-switch-link">
        <Link className="auth-back-link" href={`/${locale}/login`}>
          <ArrowLeft size={14} />
          {t("backToLogin")}
        </Link>
      </div>
    </AuthShell>
  );
}
