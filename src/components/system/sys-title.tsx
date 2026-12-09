import styles from "./sys-page.module.css";

/* A page title with the blue square bound to its last word. */
export function SysTitle({ text }: { text: string }) {
  const clean = text.trim().replace(/\.$/, "");
  const cut = clean.lastIndexOf(" ");
  const head = cut === -1 ? "" : clean.slice(0, cut + 1);
  const last = cut === -1 ? clean : clean.slice(cut + 1);
  return (
    <h1 className={styles.title} data-hn-wipe>
      {head}
      <span className={styles.nowrap}>
        {last}
        <span className={styles.mark} aria-hidden="true" />
      </span>
    </h1>
  );
}
