import { Fira_Sans, Fira_Sans_Extra_Condensed } from "next/font/google";
import { LangProvider } from "@/components/LangProvider";
import "./globals.scss";

const display = Fira_Sans_Extra_Condensed({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Fira_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Goryachka & Co. — Barfly, Süzməli, Jiguli, Myaso, Can Cigər, Bakı",
  description: "Bakıda beş məkan: Barfly kokteyl barı, Süzməli pivə pabı, Jiguli ryumoçnaya, Myaso BBQ, Can Cigər şaşlıçnaya. Ünvanlar, iş saatları, menyular.",
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#d22630",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az" className={`${display.variable} ${body.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
