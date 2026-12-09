"use client";

import { useState } from "react";
import { venues } from "@/data/venues";
import { actions } from "@/data/actions";
import { useLang } from "./LangProvider";
import styles from "./Passport.module.scss";

export default function Passport() {
  const { lang } = useLang();
  const a = actions[lang];
  const [stamped, setStamped] = useState(["suzmeli", "jiguli"]);
  const count = stamped.length;

  const toggle = (id) => setStamped((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <section className={styles.passport}>
      <div className={`${styles.grid} wrap`}>
        <div>
          <h2 className={styles.title}>{a.passTitle}</h2>
          <p className={styles.lead}>{a.passLead}</p>
          <p className={styles.count} aria-live="polite">
            {count === venues.length ? a.passDone : `${count} / ${venues.length} ${a.stamps}`}
          </p>
        </div>

        <ul className={styles.stamps}>
          {venues.map((v, i) => {
            const on = stamped.includes(v.id);
            return (
              <li key={v.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(v.id)}
                  className={`${styles.stamp} ${on ? styles.on : ""}`}
                  style={{ "--r": `${[-8, 6, -4, 9, -6][i]}deg` }}
                >
                  <span>{v.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
