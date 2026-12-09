"use client";

import { useEffect, useRef, useState } from "react";
import { venues } from "@/data/venues";
import { actions, whatsapp } from "@/data/actions";
import { useLang } from "./LangProvider";
import styles from "./Booking.module.scss";

export function openBooking(venueId, tab = "table") {
  window.dispatchEvent(new CustomEvent("goryachka:book", { detail: { venueId, tab } }));
}

const venueChoices = venues.flatMap((v) =>
  v.branches.length > 1
    ? v.branches.map((b, i) => ({ id: `${v.id}-${i}`, venueId: v.id, label: (l) => `${v.name}, ${b.label[l]}` }))
    : [{ id: v.id, venueId: v.id, label: () => v.name }],
);

export default function Booking() {
  const { lang } = useLang();
  const a = actions[lang];
  const ref = useRef(null);
  const [tab, setTab] = useState("table");
  const [form, setForm] = useState({ venue: venueChoices[0].id, date: "", time: "20:00", guests: "2", name: "", kind: 0, note: "" });
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    const iso = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    setToday(iso);
    setForm((f) => ({ ...f, date: f.date || iso }));
  }, []);

  useEffect(() => {
    const onBook = (e) => {
      const choice = venueChoices.find((c) => c.venueId === e.detail.venueId);
      if (choice) setForm((f) => ({ ...f, venue: choice.id }));
      setTab(e.detail.tab);
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("goryachka:book", onBook);
    return () => window.removeEventListener("goryachka:book", onBook);
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const choice = venueChoices.find((c) => c.id === form.venue);
    const data = { ...form, venue: choice.label(lang), kind: a.kinds[form.kind] };
    const text = tab === "table" ? a.msgTable(data) : a.msgEvent(data);
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section id="booking" ref={ref} className={styles.booking}>
      <div className={`${styles.grid} wrap`}>
        <div className={styles.side}>
          <h2 className={styles.title}>{a.title}</h2>
          <div className={styles.tabs} role="tablist">
            {["table", "event"].map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? styles.on : ""} onClick={() => setTab(k)}>
                {a.tabs[k]}
              </button>
            ))}
          </div>
          <p className={styles.lead}>{tab === "table" ? a.tableLead : a.eventLead}</p>
        </div>

        <form className={styles.form} onSubmit={submit}>
          <label className={styles.wide}>
            <span>{a.venue}</span>
            <select value={form.venue} onChange={set("venue")}>
              {venueChoices.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label(lang)}
                </option>
              ))}
            </select>
          </label>

          {tab === "event" && (
            <label className={styles.wide}>
              <span>{a.kind}</span>
              <select value={form.kind} onChange={set("kind")}>
                {a.kinds.map((k, i) => (
                  <option key={k} value={i}>
                    {k}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label>
            <span>{a.date}</span>
            <input type="date" required min={today} value={form.date} onChange={set("date")} />
          </label>

          {tab === "table" ? (
            <label>
              <span>{a.time}</span>
              <input type="time" required value={form.time} onChange={set("time")} />
            </label>
          ) : null}

          <label>
            <span>{a.guests}</span>
            <input type="number" required min="1" max={tab === "table" ? 20 : 300} value={form.guests} onChange={set("guests")} />
          </label>

          <label className={tab === "table" ? "" : styles.wide}>
            <span>{a.name}</span>
            <input type="text" required autoComplete="name" value={form.name} onChange={set("name")} />
          </label>

          {tab === "event" && (
            <label className={styles.wide}>
              <span>{a.note}</span>
              <textarea rows="3" value={form.note} onChange={set("note")} />
            </label>
          )}

          <button type="submit" className={styles.send}>
            {tab === "table" ? a.sendTable : a.sendEvent}
          </button>
          <p className={styles.demo}>{a.demoNote}</p>
        </form>
      </div>
    </section>
  );
}
