import { useEffect } from "react";
import CertificateCard from "../app/certificate-card";
import LangSwitch from "../app/lang-switch";
import { useLang } from "../lib/i18n";
import "./landing.css";

export default function Landing({ onEnter }: { onEnter: () => void }) {
  const { lang, t } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const problems = [
    [t("Paper gets lost", "Бумага теряется"), t("A certificate on paper can be lost or damaged, and getting a copy takes time.", "Бумажный сертификат можно потерять или испортить, а на копию нужно время.")],
    [t("A PDF can be edited", "PDF легко изменить"), t("Changing a name or a date in a file takes a few minutes.", "Поменять имя или дату в файле можно за несколько минут.")],
    [t("Checking is manual", "Проверка вручную"), t("To confirm a certificate, someone has to write to the organizer and wait.", "Чтобы подтвердить сертификат, приходится писать организатору и ждать.")],
  ];

  const features = [
    [t("Verifiable", "Проверяемый"), t("Each certificate is an NFT in the organization's collection on Solana Devnet, with its image attached.", "Каждый сертификат — это NFT из коллекции организации в Solana Devnet, с картинкой.")],
    [t("Non-transferable", "Не передаётся"), t("The NFT is frozen in the graduate's wallet, so it cannot be sold or passed to someone else.", "NFT заморожен в кошельке выпускника: его нельзя продать или передать другому.")],
    [t("Easy to check", "Легко проверить"), t("Scan the QR code or search by email. No wallet and no sign-up needed.", "Отсканируйте QR-код или найдите по email. Кошелёк и регистрация не нужны.")],
  ];

  const steps = [
    [t("Issue", "Выпуск"), t("The organizer fills in the graduate's details and signs with their wallet.", "Организатор вводит данные выпускника и подписывает своим кошельком.")],
    [t("Receive", "Получение"), t("The graduate gets the certificate as an NFT, with a QR code on it.", "Выпускник получает сертификат в виде NFT с QR-кодом.")],
    [t("Verify", "Проверка"), t("Anyone scans the code and sees the record on chain.", "Любой сканирует код и видит запись в блокчейне.")],
  ];

  const audience = [
    [t("Graduates", "Выпускникам"), t("Show your achievement with a link or a QR code, even if the paper copy is gone.", "Показывайте достижение ссылкой или QR-кодом, даже если бумажной копии уже нет.")],
    [t("Employers", "Работодателям"), t("Check a candidate's certificate yourself in a few seconds.", "Проверяйте сертификат кандидата сами за несколько секунд.")],
    [t("Organizers", "Организаторам"), t("Issue certificates from one form and stop answering confirmation requests.", "Выпускайте сертификаты из одной формы и не отвечайте на просьбы подтвердить их.")],
  ];

  const faq = [
    [t("Do I need a crypto wallet to check a certificate?", "Нужен ли криптокошелёк для проверки?"), t("No. Checking works in an ordinary browser.", "Нет. Проверка работает в обычном браузере.")],
    [t("Which wallets hold the certificate?", "В каких кошельках хранится сертификат?"), t("It belongs to a Solana address, for example one created in Phantom or MetaMask.", "Он принадлежит Solana-адресу, например созданному в Phantom или MetaMask.")],
    [t("What is written to the blockchain?", "Что записывается в блокчейн?"), t("The graduate's name, certificate number, program, issue date and the image. Phone numbers and emails are not.", "ФИО, номер сертификата, программа, дата выдачи и картинка. Телефон и email не записываются.")],
    [t("Is this a finished product?", "Это готовый продукт?"), t("Not yet. It is an MVP on the Solana test network, where certificate images are kept for about 60 days.", "Пока нет. Это MVP в тестовой сети Solana, где картинки сертификатов хранятся около 60 дней.")],
  ];

  const cards = (items: string[][]) => (
    <div className="features">
      {items.map(([title, text]) => (
        <article key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );

  return (
    <div className="landing">
      <header>
        <img src="brand/logo-mark.png" alt="" />
        <strong>NFT Certificates</strong>
        <LangSwitch />
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">KBTU Startup Incubator · startup-course.com</p>
            <h1>{t("Certificates that prove themselves", "Сертификаты, которые доказывают себя сами")}</h1>
            <p className="lead">{t("A paper diploma can be lost and a PDF can be edited. An NFT certificate keeps a record on Solana that anyone can check.", "Бумажный диплом можно потерять, а PDF — подделать. NFT-сертификат хранит запись в Solana, которую может проверить любой.")}</p>
          </div>
          <CertificateCard recipientName="Your Name" certificateNumber="—" issueDate="2026-12-14" program="Технологическое предпринимательство и стартапы" sample />
        </section>

        <section>
          <p className="eyebrow">{t("The problem", "Проблема")}</p>
          {cards(problems)}
        </section>

        <section>
          <p className="eyebrow">{t("The solution", "Решение")}</p>
          {cards(features)}
        </section>

        <section>
          <p className="eyebrow">{t("How it works", "Как это работает")}</p>
          <ol className="steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <p className="eyebrow">{t("Who it is for", "Для кого")}</p>
          {cards(audience)}
        </section>

        <section>
          <p className="eyebrow">{t("Questions", "Вопросы")}</p>
          <div className="faq">
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span>{t("Educational MVP on Solana Devnet", "Учебный MVP в Solana Devnet")}</span>
        {/* the hidden way into the product; "#app" in the address does the same */}
        <button type="button" className="secret" aria-label={t("Open the product", "Открыть продукт")} onClick={onEnter}>✦</button>
      </footer>
    </div>
  );
}
