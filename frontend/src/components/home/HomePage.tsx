"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CreditCard,
  LifeBuoy,
  QrCode,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { LocaleToggle } from "@/components/LocaleToggle";
import { getStoredToken } from "@/lib/auth";

export function HomePage({ locale }: { locale: string }) {
  const t = useTranslations("home");
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    setHasSession(Boolean(getStoredToken()));
  }, []);

  const features = [
    { icon: CalendarDays, title: t("feature1Title"), desc: t("feature1Desc") },
    { icon: QrCode, title: t("feature2Title"), desc: t("feature2Desc") },
    { icon: CreditCard, title: t("feature3Title"), desc: t("feature3Desc") },
    { icon: LifeBuoy, title: t("feature4Title"), desc: t("feature4Desc") },
  ];

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="home-container home-nav">
          <Link className="brand-lockup" href={`/${locale}`} aria-label="VUS OnePortal">
            <span className="brand-mark brand-mark-navy">V</span>
            <span className="brand-name brand-name-dark">VUS <i>ONEPORTAL</i></span>
          </Link>

          <nav className="home-nav-actions" aria-label="Primary navigation">
            <LocaleToggle locale={locale} />
            {hasSession ? (
              <Link className="button button-primary" href={`/${locale}/portal`}>
                {t("openPortal")}
                <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link className="button button-ghost" href={`/${locale}/login`}>
                  {t("loginBtn")}
                </Link>
                <Link className="button button-primary" href={`/${locale}/register`}>
                  {t("registerBtn")}
                  <ArrowRight size={16} />
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <div className="home-container home-hero-inner">
            <div className="home-eyebrow">
              <Sparkles size={14} />
              <span>{t("eyebrow")}</span>
            </div>
            <h1>{t("title")}</h1>
            <p className="home-subtitle">{t("subtitle")}</p>
            <div className="home-cta-group">
              <Link className="button button-primary home-cta-primary" href={`/${locale}/login`}>
                {t("loginBtn")}
                <ArrowRight size={17} />
              </Link>
              <Link className="button button-outline" href={`/${locale}/register`}>
                {t("registerBtn")}
              </Link>
            </div>
          </div>
        </section>

        <section className="home-features">
          <div className="home-container">
            <div className="home-section-label">{t("exploreFeatures")}</div>
            <div className="home-feature-grid">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="home-feature-card" key={item.title}>
                    <div className="home-feature-icon">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <h2>{item.title}</h2>
                    <p>{item.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-container home-footer-inner">
          <span>VUS · HỌC TẬP TRỌN ĐỜI</span>
          <span>© 2026 VUS OnePortal</span>
        </div>
      </footer>
    </div>
  );
}
