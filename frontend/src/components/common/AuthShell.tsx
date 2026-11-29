"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { LocaleToggle } from "@/components/LocaleToggle";

type AuthShellProps = {
  locale: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function AuthShell({ locale, icon, title, subtitle, children }: AuthShellProps) {
  const t = useTranslations("login");

  return (
    <main className="login-page">
      <section className="login-showcase">
        <div className="showcase-grid" aria-hidden="true" />
        <div className="showcase-topline">
          <Link className="brand-lockup" href={`/${locale}`} aria-label="VUS OnePortal">
            <span className="brand-mark">V</span>
            <span className="brand-name">VUS <i>ONEPORTAL</i></span>
          </Link>
          <span className="showcase-campus">ENGLISH CENTERS · VIETNAM</span>
        </div>
        <div className="showcase-content">
          <div className="eyebrow"><span className="eyebrow-dot" />{t("eyebrow")}</div>
          <h1>{t("title")}</h1>
          <p>{t("subtitle")}</p>
          <div className="showcase-proof">
            <div className="proof-icon"><BookOpenCheck size={19} strokeWidth={1.8} /></div>
            <div><b>Learning, all in one place.</b><span>Class · Progress · Community</span></div>
            <ArrowRight size={17} className="proof-arrow" />
          </div>
          <div className="showcase-decoration" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <span className="decoration-letter">V.</span><span className="decoration-accent" />
          </div>
        </div>
        <div className="showcase-footer"><span>VUS · HỌC TẬP TRỌN ĐỜI</span><span>© 2026</span></div>
      </section>

      <section className="login-panel">
        <header className="login-panel-header">
          <Link className="mobile-brand" href={`/${locale}`}>VUS <i>ONEPORTAL</i></Link>
          <div className="auth-header-actions">
            <Link className="auth-home-link" href={`/${locale}`}>{t("backHome")}</Link>
            <LocaleToggle locale={locale} />
          </div>
        </header>
        <div className="login-card-wrap">
          <div className="login-heading">
            <span className="login-icon">{icon}</span>
            <div className="small-label">VUS ONEPORTAL</div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          {children}

          <div className="secure-note"><ShieldCheck size={15} />{t("secure")}</div>
        </div>
        <footer className="login-footer">
          <a href="mailto:support@vus.vn">{locale === "vi" ? "Cần trợ giúp?" : "Need help?"}</a>
          <span>VUS · English Centers</span>
        </footer>
      </section>
    </main>
  );
}
