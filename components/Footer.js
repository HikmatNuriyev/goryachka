"use client";

import { venues } from "@/data/venues";
import { useLang } from "./LangProvider";
import styles from "./Footer.module.scss";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.cols} wrap`}>
        <p className={styles.about}>{t.footer}</p>
        <ul className={styles.links}>
          {venues.map((v) => (
            <li key={v.id}>
              <a href={`#${v.id}`}>{v.name}</a>
              <a href={v.instagram} target="_blank" rel="noopener noreferrer">
                {t.instagram}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.word} aria-hidden="true">
        Goryachka &amp; Co.
      </p>
    </footer>
  );
}
