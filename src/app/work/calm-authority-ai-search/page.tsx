import Image from "next/image";
import Link from "next/link";
import { calmAuthorityProof as proof } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { SysTitle } from "@/components/system/sys-title";
import styles from "@/components/system/sys-page.module.css";

export const metadata = pageMetadata({ title: "Calm Authority: AI-search results", description: "Results from three financial-adviser comparison guides optimised for AI search.", path: proof.href });

const results = [
 ["Fidelius", "fidelius.svg", "2", "16", "+700%"], ["Boolers", "boolers.svg", "2", "10", "+400%"],
 ["Attivo", "attivo.svg", "2", "5", "+150%"], ["Amber River", "amber-river.png", "19", "34", "+79%"],
 ["Acumen", "acumen.svg", "0", "12", "12 new"]
];

export default function CalmAuthoritySearchCase() {
  return (
    <main className={styles.page}>
      <BreadcrumbSchema items={[{ name: "Services", path: "/services" }, { name: "Calm Authority case study", path: "/work/calm-authority-ai-search" }]} />
      <section className={styles.opening}>
        <div className={`${styles.frame} ${styles.split}`}>
          <div>
            <SysTitle text="Calm Authority: AI-search results" />
            <Image src="/assets/logos/calm-authority.png" alt="Calm Authority" width={180} height={66} className={styles.logo} />
            <div className={styles.intro}>
              <p>{proof.context} {proof.result} <strong>{proof.highlight}</strong></p>
              <p>{proof.shortlist}</p>
              <p>Within 30 days, Calm Authority went from zero citations to the sixth most-cited source across the full study.</p>
            </div>
            <div className={styles.links}>
              <Link href="/research/uk-financial-advice-2026">Read the UK financial-advice AI-search study</Link>
              <a href="https://www.calmauthority.ai/best/financial-advisers-uk">View the published guide</a>
              <Link href="/services">Back to services</Link>
            </div>
          </div>
          <div className={styles.card}>
            <h2 className={styles.tableTitle}>Shortlist appearances before and after publication</h2>
            <table className={styles.table}>
              <caption className="sr-only">Selected firms appearing in AI-generated adviser shortlists before and after the guides were published</caption>
              <thead><tr>{["Firm", "Before", "After", "Increase"].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
              <tbody>
                {results.map(([firm, logo, before, after, increase]) => (
                  <tr key={firm}>
                    <th scope="row"><Image src={`/assets/logos/firms/${logo}`} alt="" width={130} height={50} className={styles.firmLogo} /><span className="sr-only">{firm}</span></th>
                    <td>{before}</td><td>{after}</td><td>{increase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.note}>Firm appearances across equivalent 225-answer studies. Selected examples; observed changes rather than an isolated measure of the guides’ effect.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
