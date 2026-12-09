import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/components/research/research-index.module.css";
import { researchEditions, researchFranchise, researchListing } from "@/content/research";
import { pageMetadata } from "@/lib/metadata";
import { aiSearchFeaturedPress, clientStats, researchCommission, researchWhyNow } from "@/content/site";
import { LastWordMark } from "@/components/last-word-mark";
import { HomeNextMotion } from "@/components/home-next/home-next-motion";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";

const hasPublishedEdition = researchEditions.some(
  (edition) => edition.publicationStatus === "published" || edition.publicationStatus === "corrected"
);

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Research | Studio Baggio",
    description: researchFranchise.description,
    path: "/research"
  }),
  robots: hasPublishedEdition
    ? { index: true, follow: true }
    : { index: false, follow: false, noarchive: true }
};

export default function ResearchIndexPage() {
  const editions = researchListing;

  return (
    <div className={`${styles.researchIndex} home-4b research-page research-index`} data-research-page>
      <BreadcrumbSchema items={[{ name: "Research", path: "/research" }]} />
      <HomeNextMotion />
      <header className="research-index-masthead">
        <div className="editorial-container research-index-masthead__shell">
          <div className="research-index-masthead__frame">
            <h1 data-hn-wipe>
              <LastWordMark text={researchFranchise.name} />
            </h1>
          </div>

          <div className={styles.featuredPress} aria-label="Research featured in">
            <p>{aiSearchFeaturedPress.label}</p>
            <div className={styles.featuredLogos}>
              {aiSearchFeaturedPress.logos.map((logo) => (
                <Image
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={16}
                />
              ))}
            </div>
          </div>

          <div className={styles.editions} aria-labelledby="research-editions-title">
            <h2 className={`${styles.whyTitle} ${styles.editionsTitle}`} id="research-editions-title" data-hn-wipe>
              Latest editions
              <i className={styles.whyMark} aria-hidden="true" />
            </h2>
            <ul className={styles.editionGrid}>
              {editions.map((edition) => (
                <li key={edition.href} className={styles.editionCard}>
                  <div className={styles.editionBar} aria-hidden="true" />
                  <div className={styles.editionBody}>
                    <h2 className={styles.editionTitle}>
                      <Link href={edition.href}>{edition.title}</Link>
                    </h2>
                    <p className={styles.editionSummary}>{edition.summary}</p>
                    <p className={styles.editionDate}>Research date {edition.dateLabel}</p>
                    <Link href={edition.href} className={styles.editionLink} aria-label={`View results: ${edition.title}`}>
                      View results
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <section className={styles.whyNow} aria-labelledby="research-why-now">
            <h2 id="research-why-now" className={styles.whyTitle} data-hn-wipe>
              {researchWhyNow.label}
              <i className={styles.whyMark} aria-hidden="true" />
            </h2>
            <p className={styles.whyStatement}>{researchWhyNow.statement}</p>
            <ul className={styles.whyGrid}>
              {researchWhyNow.stats.map((id) => {
                const stat = clientStats[id];
                return (
                  <li key={id}>
                    <p className={styles.whyText}>
                      <strong>{stat.figure}</strong> {stat.text}
                    </p>
                    <p className={styles.whySource}>{stat.source}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          <div className={styles.commission}>
            <p>
              <strong>{researchCommission.title}.</strong> {researchCommission.body}
            </p>
            <Link href={researchCommission.cta.href} className={styles.call}>
              {researchCommission.cta.label}
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
