import { useEffect, type ReactNode } from "react";
import LangSwitch from "../app/lang-switch";
import { useLang } from "../lib/i18n";
import "./landing.css";

export default function SiteShell({ onEnter, children }: { onEnter: () => void; children: ReactNode }) {
  const { lang, t } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const nav = [
    ["#about", t("About us", "О нас")],
    ["#project", t("Project", "О проекте")],
    ["#gallery", t("Gallery", "Галерея")],
    ["#news", t("News", "Новости")],
    ["#contacts", t("Contacts", "Контакты")],
  ];
  const segments = [
    ["#for-graduates", t("For graduates", "Выпускникам")],
    ["#for-employers", t("For employers", "Работодателям")],
    ["#for-organizers", t("For organizers", "Организаторам")],
  ];

  return (
    <div className="landing">
      <header>
        <a className="logo" href="#">
          <img src="brand/logo-mark.png" alt="" />
          <strong>NFT Certificates</strong>
        </a>
        <nav aria-label={t("Site sections", "Разделы сайта")}>
          {nav.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <LangSwitch />
      </header>
      <main>{children}</main>
      <footer>
        <div className="footer-links">
          <span>{t("Educational MVP on Solana Devnet", "Учебный MVP в Solana Devnet")}</span>
          {segments.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        {/* the hidden way into the product; "#app" in the address does the same */}
        <button type="button" className="secret" aria-label={t("Open the product", "Открыть продукт")} onClick={onEnter}>✦</button>
      </footer>
    </div>
  );
}
