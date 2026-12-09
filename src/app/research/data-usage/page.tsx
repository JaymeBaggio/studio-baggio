import type { Metadata } from "next";
import {
  researchDataUsageDate,
  researchDataUsagePath,
  researchDataUsageVersion
} from "@/lib/research-schema";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { SysTitle } from "@/components/system/sys-title";
import styles from "@/components/system/sys-page.module.css";

const title = "Research data usage | Studio Baggio";
const description =
  "Terms for citing and reusing data published in Studio Baggio research reports.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: researchDataUsagePath
});

const usageItems = [
  {
    title: "Citation and attribution",
    body:
      "You may cite individual findings from a published Studio Baggio report. Credit Studio Baggio, name the report edition and link to the report page wherever a link can be included."
  },
  {
    title: "Reuse requiring permission",
    body:
      "The reports and datasets are not released under an open licence. Written permission is required to reproduce or redistribute a dataset or substantial extract, use the data to train or evaluate a model, include it in a commercial product, or sell, sublicense or republish it."
  },
  {
    title: "Requesting permission",
    body:
      "For reuse beyond a short attributed citation, email jayme@studiobaggio.ai with the report name, the material you want to use and where it will appear."
  },
  {
    title: "Dated research",
    body:
      "Each report is a dated snapshot produced under the method stated on its report page. AI answers and market conditions change over time. Cite the edition date and do not present the findings as a live or permanent ranking."
  },
  {
    title: "Rights reserved",
    body:
      "Copyright and database rights are owned by Studio Baggio Ltd unless a report states otherwise. All rights are reserved except for the limited citation permission above."
  }
] as const;

export default function ResearchDataUsagePage() {
  return (
    <main className={styles.page}>
      <BreadcrumbSchema items={[{ name: "Research", path: "/research" }, { name: "Research data usage", path: "/research/data-usage" }]} />
      <section className={styles.opening}>
        <div className={styles.frame}>
          <SysTitle text="Using Studio Baggio research data." />
          <p className={styles.lead}>
            These terms explain how Studio Baggio research may be cited and when permission
            is required.
          </p>
          <p id={`version-${researchDataUsageDate}`} className={styles.text}>
            Version {researchDataUsageVersion} · {researchDataUsageDate}
          </p>
        </div>
      </section>
      <section className={styles.body}>
        <div className={styles.frame}>
          <ul className={styles.cards}>
            {usageItems.map((item) => (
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
