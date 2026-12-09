import type { Metadata } from "next";
import { metadata as siteMetadata, privacyPage } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { SysTitle } from "@/components/system/sys-title";
import styles from "@/components/system/sys-page.module.css";

export const metadata: Metadata = pageMetadata({ ...siteMetadata.privacy, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <BreadcrumbSchema items={[{ name: "Privacy", path: "/privacy" }]} />
      <section className={styles.opening}>
        <div className={styles.frame}>
          <SysTitle text={privacyPage.title} />
        </div>
      </section>
      <section className={styles.body}>
        <div className={styles.frame}>
          <ul className={styles.cards}>
            {privacyPage.items.map((item) => (
              <li key={item.title} className={styles.card}>
                <h2 className={styles.cardTitle}>{item.title}</h2>
                <p className={styles.cardText}>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
