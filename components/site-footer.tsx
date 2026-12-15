import { pageT } from "@/lib/page";
import { config } from "@/lib/config";
import { BrandMark } from "./brand-mark";

// flowplan.org's footer: the brand with a line, columns of links and a
// bottom row.
export async function SiteFooter() {
  const { t, locale } = await pageT();
  // The website's legal pages, in the visitor's language (/de/…, /en/…).
  const site = `https://flowplan.org/${locale}`;
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="brand">
            <BrandMark size={20} />
            <span>flowplan</span>
          </span>
          <p>{t("Design-Bewertungen für Flowplan – keine Tracker, keine Werbung.", "Design votes for Flowplan – no trackers, no ads.")}</p>
        </div>
        <nav className="footer-cols" aria-label={t("Weiteres", "More")}>
          <div>
            <p className="footer-head">Flowplan</p>
            <a href="https://flowplan.org">flowplan.org</a>
            <a href={config.galleryUrl()}>{t("UI-Galerie", "UI gallery")}</a>
          </div>
          <div>
            <p className="footer-head">{t("Rechtliches", "Legal")}</p>
            <a href={`${site}/impressum`}>{t("Impressum", "Legal notice")}</a>
            <a href={`${site}/datenschutz`}>{t("Datenschutz", "Privacy")}</a>
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <a href="https://github.com/yannicschuller/flowplan-vote">{t("Quellcode", "Source code")}</a>
        <span>{t("Freie Software unter der AGPL-3.0", "Free software under the AGPL-3.0")}</span>
      </div>
    </footer>
  );
}
