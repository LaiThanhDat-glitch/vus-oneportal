"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/common/AuthShell";
import { registerAccount } from "@/lib/auth";

export function RegisterPage({ locale }: { locale: string }) {
  const t = useTranslations("register");
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError(t("passwordMismatch"));
      return;
    }

    setLoading(true);
    try {
      await registerAccount({ full_name: fullName, email, password });
      router.replace(`/${locale}/portal`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      locale={locale}
      icon={<UserPlus size={18} />}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <form className="login-form" onSubmit={submit}>
        <label htmlFor="full-name">{t("fullName")}</label>
        <input
          id="full-name"
          type="text"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder={t("fullNamePlaceholder")}
          autoComplete="name"
          minLength={2}
          required
        />

        <label htmlFor="register-email">{t("email")}</label>
        <input
          id="register-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t("emailPlaceholder")}
          autoComplete="email"
          required
        />

        <label htmlFor="register-password">{t("password")}</label>
        <input
          id="register-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder={t("passwordPlaceholder")}
          autoComplete="new-password"
          minLength={6}
          required
        />

        <label htmlFor="confirm-password">{t("confirmPassword")}</label>
        <input
          id="confirm-password"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder={t("confirmPasswordPlaceholder")}
          autoComplete="new-password"
          minLength={6}
          required
        />

        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-primary login-submit" type="submit" disabled={loading}>
          {loading ? t("loading") : t("submit")}
          <ArrowRight size={17} />
        </button>
      </form>

      <div className="auth-switch-link">
        <span>{t("hasAccount")}</span>{" "}
        <Link href={`/${locale}/login`}>{t("signInNow")}</Link>
      </div>
    </AuthShell>
  );
}
