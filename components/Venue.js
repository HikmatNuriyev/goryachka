"use client";

import { useLang } from "./LangProvider";
import { openBooking } from "./Booking";
import { actions } from "@/data/actions";
import styles from "./Venue.module.scss";

export default function Venue({ venue, flip }) {
  const { lang, t } = useLang();
  const vt = t.venues[venue.id];
  const hours = venue.closes ? `${venue.opens}–${venue.closes}, ${t.daily}` : `${t.from} ${venue.opens}`;

  return (
    <section id={venue.id} className={`${styles.venue} ${flip ? styles.flip : ""}`}>
      <div className={`${styles.grid} wrap`}>
        <figure className={styles.cover}>
          <img src={`/images/${venue.photos[0]}.jpg`} alt={venue.full} loading="lazy" />
        </figure>

        <div className={styles.content}>
          <p className={styles.kind}>
            {vt.kind}, {vt.area}
          </p>
          <h2 className={styles.name}>{venue.name}</h2>
          <p className={styles.text}>{vt.text}</p>

          {venue.branches.map((b, i) => (
            <div key={i} className={styles.branch}>
              {b.label && <h3 className={styles.branchName}>{b.label[lang]}</h3>}
              <dl className={styles.info}>
                <div>
                  <dt>{t.address}</dt>
                  <dd>{b.address[lang]}</dd>
                </div>
                <div>
                  <dt>{t.phone}</dt>
                  <dd>
                    <a href={`tel:${b.phone}`}>{b.phoneLabel}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t.hours}</dt>
                  <dd>{hours}</dd>
                </div>
              </dl>
              <div className={styles.actions}>
                <button type="button" className={styles.primary} onClick={() => openBooking(venue.id)}>
                  {actions[lang].bookCta}
                </button>
                <a href={`tel:${b.phone}`}>{t.call}</a>
                <a href={b.menu} target="_blank" rel="noopener noreferrer">
                  {t.menu}
                </a>
                <a href={b.map} target="_blank" rel="noopener noreferrer">
                  {t.map}
                </a>
              </div>
            </div>
          ))}

          <a href={venue.instagram} target="_blank" rel="noopener noreferrer" className={styles.ig}>
            {t.instagram}
          </a>

          <div className={styles.more}>
            {venue.photos.slice(1).map((p) => (
              <img key={p} src={`/images/${p}.jpg`} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
