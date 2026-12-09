import styles from "./audit.module.scss";

export const metadata = {
  title: "goryachka.az — sayt üzrə qısa hesabat",
  robots: { index: false, follow: false },
};

const scores = [
  { label: "Performans", value: 92 },
  { label: "Əlçatanlıq", value: 93 },
  { label: "Best practices", value: 100 },
  { label: "SEO (texniki)", value: 100 },
];

const findings = [
  {
    title: "Google-da öz adınızla axtaranda sayt çıxmır",
    body: [
      "“süzməli pub bakı” axtarışında ilk 9 nəticədə goryachka.az yoxdur. Onun yerinə 2GIS, Wolt, Tripadvisor, bir-yer.az kimi kataloqlar çıxır. “pub bakı” axtarışında da sayt görünmür, rəqiblərdən icepub.az isə 6-cı yerdədir.",
      "Səbəb sadədir: səhifə başlıqları “Goryachka & Co. - Suzmeli” formasındadır, mətnlər yalnız ingiliscədir və səhifələrdə “Bakı”, “pab”, “Yasamal”, “kokteyl barı” kimi insanların axtardığı sözlər yoxdur.",
    ],
    fix: "Hər məkan üçün azərbaycanca və rusca başlıq və təsvir, ünvan mətni və Google-a məkanın restoran olduğunu bildirən strukturlaşdırılmış məlumat (schema.org).",
  },
  {
    title: "Məkan səhifələrində ünvan, telefon və iş saatı yoxdur",
    body: [
      "Beş məkandan yalnız Can Cigər səhifəsində telefon var. Qalanlarında qonaq ünvanı, iş saatını və zəng nömrəsini tapmır. Halbuki bu məlumatlar Google kartlarında var: məsələn, Barfly üçün Böyük Qala 41 və 055 291 46 16.",
      "Nəticədə saytdan gələn qonaq rezerv üçün Instagram-a və ya Google-a keçir, bir hissəsi isə yolda itir.",
    ],
    fix: "Hər məkanda ünvan, bir toxunuşla zəng düyməsi, iş saatı və xəritə linki. Süzməli üçün iki filial ayrıca.",
    image: { src: "/audit/suzmeli-mobile.png", alt: "Süzməli səhifəsinin mobil görünüşü: təsvir və menyu düymələri var, ünvan və telefon yoxdur" },
  },
  {
    title: "Sayt yalnız ingiliscədir",
    body: [
      "Qonaqların böyük hissəsi azərbaycanca və rusca axtarır və oxuyur. İngiliscə mətn turistlər üçün yaxşıdır, amma yerli qonaq üçün sayt yad görünür və axtarışda da itir.",
    ],
    fix: "AZ / RU / EN dil keçidi. Mətnlər qısadır, tərcümə bir neçə saatlıq işdir.",
  },
  {
    title: "Kiçik texniki məqamlar",
    body: [
      "Ana səhifədə əsas başlıq (h1) yoxdur, səhifənin dili (lang) göstərilməyib, şəkillərdə ölçülər yazılmayıb. Bunlar Google və ekran oxuyucuları üçün vacibdir, düzəltməsi təxminən bir saat çəkir.",
    ],
  },
];

const ideas = [
  {
    title: "Korporativ və ad günü sorğuları",
    text: "Tarix, adam sayı və məkanı seçən forma, sorğu birbaşa WhatsApp-a düşür. Dekabrda bir banket sorğusu saytın xərcini çıxara bilər.",
  },
  {
    title: "Onlayn masa bronu",
    text: "Qonaq Instagram-da yazışmadan masa bron edir: məkan, tarix, saat, adam sayı. Menecer cavabı elə WhatsApp-da verir, əlavə proqram lazım deyil.",
  },
  {
    title: "Goryachka pasportu",
    text: "Beş məkan üçün bir loyallıq kartı: hər məkanda QR ilə möhür, beşini toplayana hədiyyə. Süzməlinin qonağını Jiguliyə, Myaso-ya, Barfly-a aparır.",
  },
  {
    title: "Masada QR ilə Google rəyi",
    text: "Razı qalan qonaq Google rəy səhifəsinə yönləndirilir, narazı qalanın rəyi isə birbaşa rəhbərliyə gedir. Rəylər artdıqca xəritədə və axtarışda daha yuxarı çıxırsınız.",
  },
  {
    title: "Aylıq hesabat",
    text: "Hər ay saytdan neçə zəng, bron və tədbir sorğusu gəldiyini rəqəmlərlə göndərirəm.",
  },
];

export default function Audit() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.mark}>
          Goryachka <span>&amp; Co.</span>
        </p>
        <h1 className={styles.title}>goryachka.az üzrə qısa hesabat</h1>
        <p className={styles.date}>9 dekabr 2026, Hikmət Nuriyev</p>
      </header>

      <section className={styles.summary}>
        <p>
          Sayt sürətli və səliqəlidir, burada problem yoxdur. Google PageSpeed mobil testinin nəticəsi:
        </p>
        <ul className={styles.scores}>
          {scores.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <p>
          Əsas məsələ başqa yerdədir: sayt qonağın “bu axşam hara gedim, harada yerləşir, neçədə açılır” sualına cavab
          vermir və Google-da məkan adları ilə axtarışda görünmür. Aşağıda dörd konkret məqam, həll yolu və sayta əlavə edilə biləcək satış imkanları var.
        </p>
      </section>

      <ol className={styles.findings}>
        {findings.map((f, i) => (
          <li key={f.title} className={styles.finding}>
            <span className={styles.num}>{i + 1}</span>
            <div className={styles.fbody}>
              <h2>{f.title}</h2>
              {f.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              {f.fix && (
                <p className={styles.fix}>
                  <strong>Həll:</strong> {f.fix}
                </p>
              )}
            </div>
            {f.image && (
              <figure className={styles.shot}>
                <img src={f.image.src} alt={f.image.alt} />
              </figure>
            )}
          </li>
        ))}
      </ol>

      <section className={styles.ideas}>
        <h2>Problemlərdən əlavə: sayt sizə qonaq gətirə bilər</h2>
        <ul>
          {ideas.map((i) => (
            <li key={i.title}>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.demo}>
        <h2>Necə görünə bilər</h2>
        <p>
          Ana səhifənin işləyən nümunəsini hazırladım: beş məkan bir ekranda, ünvan, zəng, iş saatı, menyu və xəritə, üç
          dildə. Bron və korporativ formaları da işləyir, sınaya bilərsiniz. Şəkillər və mətnlər sizin saytınızdandır.
        </p>
        <a href="/" className={styles.cta}>
          Nümunəyə bax
        </a>
      </section>

      <footer className={styles.foot}>
        <p>Hikmət Nuriyev, veb developer</p>
        <p>
          Telefon və WhatsApp: <a href="tel:+994515597989">051 559 79 89</a>
        </p>
        <p>
          Hazırladığım saytlar:{" "}
          <a href="https://nyusfera.com" target="_blank" rel="noopener noreferrer">
            nyusfera.com
          </a>
          ,{" "}
          <a href="https://kreditevi.az" target="_blank" rel="noopener noreferrer">
            kreditevi.az
          </a>
          ,{" "}
          <a href="https://azmk.az" target="_blank" rel="noopener noreferrer">
            azmk.az
          </a>
        </p>
      </footer>
    </div>
  );
}
