"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/common/AuthShell";
import { loginAccount } from "@/lib/auth";

const demoAccounts = [
  { email: "parent@vus.vn", label: "roleStudent" },
  { email: "teacher@vus.vn", label: "roleTeacher" },
  { email: "staff@vus.vn", label: "roleStaff" },
] as const;

export function LoginPage({ locale }: { locale: string }) {
  const t = useTranslations("login");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn(accountEmail = email, accountPassword = password) {
    setLoading(true);
    setError("");
    try {
      await loginAccount(accountEmail, accountPassword);
      router.replace(`/${locale}/portal`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("error"));
    } finally {
      setLoading(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void signIn();
  }

  return (
    <AuthShell
      locale={locale}
      icon={<LockKeyhole size={18} />}
      title={t("signIn")}
      subtitle={
        locale === "vi"
          ? "Chào mừng bạn quay lại. Tiếp tục hành trình học tập."
          : "Welcome back. Continue your learning journey."
      }
    >
      <form className="login-form" onSubmit={submit}>
        <label htmlFor="email">{t("email")}</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t("emailPlaceholder")}
          autoComplete="username"
          required
        />
        <div className="password-label">
          <label htmlFor="password">{t("password")}</label>
          <Link href={`/${locale}/forgot-password`}>{t("forgotPassword")}</Link>
        </div>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder={t("passwordPlaceholder")}
          autoComplete="current-password"
          required
        />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-primary login-submit" type="submit" disabled={loading}>
          {loading ? t("loading") : t("submit")}
          <ArrowRight size={17} />
        </button>
      </form>

      <div className="auth-switch-link">
        <span>{t("noAccount")}</span>{" "}
        <Link href={`/${locale}/register`}>{t("registerNow")}</Link>
      </div>

      <div className="demo-divider"><span />{t("quickDemo")}<span /></div>
      <div className="demo-buttons" id="demo">
        {demoAccounts.map((account) => (
          <button
            className="demo-button"
            type="button"
            key={account.email}
            disabled={loading}
            onClick={() => void signIn(account.email, "Demo123!")}
          >
            <span className="demo-dot" />
            {t(account.label)}
            <ArrowRight size={14} />
          </button>
        ))}
      </div>
      <div className="demo-hint"><span className="demo-hint-dot" />{t("demoHint")}</div>
    </AuthShell>
  );
}
