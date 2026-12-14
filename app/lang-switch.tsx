import { setLang, useLang } from "@/lib/i18n";

export default function LangSwitch() {
  const { lang } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label="Language / Язык">
      {(["ru", "en"] as const).map((code) => (
        <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
