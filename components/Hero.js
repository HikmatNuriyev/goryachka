"use client";

import { useState } from "react";
import { venues } from "@/data/venues";
import { langs } from "@/data/i18n";
import { useLang } from "./LangProvider";
import { actions } from "@/data/actions";
import styles from "./Hero.module.scss";

export default function Hero() {
  const { lang, t, setLang } = useLang();
  const [active, setActive] = useState(0);

  return (
    <section className={styles.hero}>
      <header className={`${styles.top} wrap`}>
        <a href="#" className={styles.mark} aria-label="Goryachka & Co.">
          Goryachka <span>&amp; Co.</span>
        </a>
        <div className={styles.tools}>
          <a href="#booking" className={styles.book}>
            {actions[lang].bookCta}
          </a>
          <div className={styles.langs} role="group" aria-label="Language">
            {langs.map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={lang === l ? styles.on : ""}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className={`${styles.body} wrap`}>
        <div className={styles.lead}>
          <p className={styles.intro}>{t.intro}</p>
          <h1 className={styles.title}>{t.pick}</h1>

          <ul className={styles.list}>
            {venues.map((v, i) => {
              const vt = t.venues[v.id];
              return (
                <li key={v.id} style={{ "--i": i }}>
                  <a
                    href={`#${v.id}`}
                    className={`${styles.row} ${active === i ? styles.current : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className={styles.name}>{v.name}</span>
                    <span className={styles.meta}>
                      <span>{vt.kind}</span>
                      <span>{vt.area}</span>
                      <span>{v.closes ? `${v.opens}–${v.closes}` : `${t.from} ${v.opens}`}</span>
                    </span>
                    <img className={styles.thumb} src={`/images/${v.photos[0]}.jpg`} alt="" loading="lazy" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={styles.frame} aria-hidden="true">
          {venues.map((v, i) => (
            <img key={v.id} src={`/images/${v.photos[0]}.jpg`} alt="" className={active === i ? styles.shown : ""} />
          ))}
          <span className={styles.caption}>{venues[active].full}</span>
        </div>
      </div>
    </section>
  );
}
