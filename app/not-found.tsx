import Link from "next/link";
import { pageT } from "@/lib/page";
import { SingleCard } from "@/components/single-card";

export default async function NotFound() {
  const { t } = await pageT();
  return (
    <SingleCard>
      <p className="nf-code" aria-hidden="true">
        404
      </p>
      <h1>{t("Nicht gefunden", "Not found")}</h1>
      <p className="lede">{t("Diese Seite gibt es nicht (mehr).", "This page doesn't exist (any more).")}</p>
      <Link className="button primary" href="/">
        {t("Zum Bewerten", "Back to voting")}
      </Link>
    </SingleCard>
  );
}
