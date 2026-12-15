import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { pageBack, pageT, pageUser } from "@/lib/page";
import { switchLanguageHref, type Locale } from "@/lib/i18n";

const LANGUAGES: { locale: Locale; short: string; name: string }[] = [
  { locale: "de", short: "DE", name: "Deutsch" },
  { locale: "en", short: "EN", name: "English" },
];

export async function SiteHeader() {
  const [{ t, locale }, user, back] = await Promise.all([pageT(), pageUser(), pageBack()]);
  const here = back.split("?")[0];
  return (
    <header className="site-header">
      <div className="bar">
        <Link href="/" className="brand" aria-label={t("Flowplan Vote – bewerten", "Flowplan Vote – vote")}>
          <BrandMark />
          <span className="brand-name">flowplan</span>
          <small>Vote</small>
        </Link>
        {user?.allowed && (
          <nav className="nav" aria-label={t("Hauptnavigation", "Main navigation")}>
            <Link href="/" aria-current={here === "/" ? "page" : undefined}>
              {t("Bewerten", "Vote")}
            </Link>
            <Link href="/mine" aria-current={here === "/mine" ? "page" : undefined}>
              <span className="long">{t("Meine Bewertungen", "My votes")}</span>
              <span className="short">{t("Meine", "Mine")}</span>
            </Link>
          </nav>
        )}
        <div className="header-actions">
          {user ? (
            <form className="inline" method="post" action="/api/auth/logout">
              <button type="submit" className="sign-out" aria-label={t("Abmelden", "Sign out")} title={`${t("Abmelden", "Sign out")} (${user.login})`}>
                {/* The icon everywhere, the word beside it where there is room. */}
                <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 4H5.5A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" />
                  <path d="M12 6.5 15.5 10 12 13.5M15.5 10H8" />
                </svg>
                <span className="long">{t("Abmelden", "Sign out")}</span>
              </button>
            </form>
          ) : (
            <Link className="header-link" href={`/login?next=${encodeURIComponent(back)}`}>
              {t("Anmelden", "Sign in")}
            </Link>
          )}
        </div>
        <nav className="header-lang" aria-label={t("Sprache", "Language")}>
          {LANGUAGES.map((l) => (
            <a key={l.locale} href={switchLanguageHref(l.locale, back)} hrefLang={l.locale} lang={l.locale} aria-label={l.name} title={l.name} aria-current={l.locale === locale ? "true" : undefined}>
              {l.short}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
