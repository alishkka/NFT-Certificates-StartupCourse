import { useLang } from "../lib/i18n";

type Segment = "for-graduates" | "for-employers" | "for-organizers";
type Pair = [string, string];

/** One landing per customer segment, each with its own value proposition. */
export default function SegmentPage({ segment }: { segment: Segment }) {
  const { t } = useLang();

  const content: Record<Segment, { eyebrow: string; title: string; lead: string; pains: Pair[]; gains: Pair[]; steps: Pair[] }> = {
    "for-graduates": {
      eyebrow: t("For graduates", "Выпускникам"),
      title: t("Your certificate is always one link away", "Ваш сертификат всегда под рукой — одной ссылкой"),
      lead: t(
        "Paper gets lost and a scan proves little. An NFT certificate stays in your Solana wallet, and anyone can check it from a QR code.",
        "Бумага теряется, а скан мало что доказывает. NFT-сертификат хранится в вашем кошельке Solana, и любой проверит его по QR-коду."
      ),
      pains: [
        [t("Lost originals", "Потерянный оригинал"), t("A new copy means writing to the organizer and waiting.", "За копией нужно писать организатору и ждать.")],
        [t("Doubts about a scan", "Скану не верят"), t("An employer cannot tell whether a PDF was edited.", "Работодатель не может понять, не правили ли PDF.")],
      ],
      gains: [
        [t("A QR code on the certificate", "QR-код на сертификате"), t("It opens a public check in any browser.", "Открывает публичную проверку в любом браузере.")],
        [t("Yours to keep", "Остаётся у вас"), t("The NFT is frozen in your wallet: no one can sell it or pass it on.", "NFT заморожен в вашем кошельке: его нельзя продать или передать.")],
        [t("Easy to share", "Легко показать"), t("Add the link to a CV, LinkedIn or a message.", "Добавьте ссылку в резюме, LinkedIn или сообщение.")],
      ],
      steps: [
        [t("Finish the course", "Закончите курс"), t("The organizer issues your certificate.", "Организатор выпускает ваш сертификат.")],
        [t("Get the NFT", "Получите NFT"), t("It arrives at your Solana address.", "Он приходит на ваш адрес Solana.")],
        [t("Share the QR code", "Покажите QR-код"), t("Whoever scans it sees the record on chain.", "Кто отсканирует, увидит запись в блокчейне.")],
      ],
    },
    "for-employers": {
      eyebrow: t("For employers", "Работодателям"),
      title: t("Check a candidate's certificate in seconds", "Проверьте сертификат кандидата за секунды"),
      lead: t(
        "No emails to the course organizer and no wallet. Scan the QR code or search by the graduate's email or phone.",
        "Без писем организатору курса и без кошелька. Отсканируйте QR-код или найдите сертификат по email или телефону выпускника."
      ),
      pains: [
        [t("Slow confirmation", "Долгое подтверждение"), t("Organizers answer requests manually, sometimes in days.", "Организаторы отвечают на запросы вручную, иногда днями.")],
        [t("Edited documents", "Исправленные документы"), t("Changing a name or a date in a PDF takes minutes.", "Поменять имя или дату в PDF можно за минуты.")],
      ],
      gains: [
        [t("Who issued it", "Кто выдал"), t("The check shows the issuer's collection on Solana.", "Проверка показывает коллекцию организатора в Solana.")],
        [t("An independent link", "Независимая ссылка"), t("Open the record in Solana Explorer yourself.", "Откройте запись в Solana Explorer сами.")],
        [t("No sign-up", "Без регистрации"), t("It works in an ordinary browser.", "Работает в обычном браузере.")],
      ],
      steps: [
        [t("Get the link or QR", "Получите ссылку или QR"), t("The candidate sends it with the CV.", "Кандидат присылает её вместе с резюме.")],
        [t("Open the check", "Откройте проверку"), t("Name, program, date and issuer appear.", "Видны имя, программа, дата и организатор.")],
        [t("Decide", "Примите решение"), t("Compare it with the CV and move on.", "Сверьте с резюме и двигайтесь дальше.")],
      ],
    },
    "for-organizers": {
      eyebrow: t("For organizers", "Организаторам"),
      title: t("Issue certificates that do not need confirming", "Выдавайте сертификаты, которые не нужно подтверждать"),
      lead: t(
        "Fill in one form, sign with your wallet, and graduates get NFT certificates in your collection. Employers check them without writing to you.",
        "Заполните одну форму, подпишите кошельком — и выпускники получат NFT-сертификаты в вашей коллекции. Работодатели проверят их, не написав вам."
      ),
      pains: [
        [t("Requests to confirm", "Запросы на подтверждение"), t("Every check by an employer lands in your inbox.", "Каждая проверка от работодателя приходит вам на почту.")],
        [t("Fakes with your logo", "Подделки с вашим логотипом"), t("A PDF with your name proves nothing.", "PDF с вашим названием ничего не доказывает.")],
      ],
      gains: [
        [t("One form", "Одна форма"), t("Name, program, date: the certificate image is built for you.", "Имя, программа, дата — изображение сертификата собирается само.")],
        [t("Your collection", "Ваша коллекция"), t("Every certificate is tied to your collection on Solana.", "Каждый сертификат привязан к вашей коллекции в Solana.")],
        [t("Fewer emails", "Меньше писем"), t("Graduates and employers check certificates on their own.", "Выпускники и работодатели проверяют сами.")],
      ],
      steps: [
        [t("Fill in the form", "Заполните форму"), t("Enter the graduate's details.", "Введите данные выпускника.")],
        [t("Sign", "Подпишите"), t("Confirm with your wallet.", "Подтвердите кошельком.")],
        [t("Hand it over", "Отдайте"), t("The graduate gets the NFT with a QR code.", "Выпускник получает NFT с QR-кодом.")],
      ],
    },
  };

  const page = content[segment];
  const cards = (items: Pair[]) => (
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
    <>
      <section className="page-head">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p className="lead">{page.lead}</p>
      </section>
      <section>
        <p className="eyebrow">{t("Today", "Сейчас")}</p>
        {cards(page.pains)}
      </section>
      <section>
        <p className="eyebrow">{t("With NFT Certificates", "С NFT Certificates")}</p>
        {cards(page.gains)}
      </section>
      <section>
        <p className="eyebrow">{t("How it works", "Как это работает")}</p>
        <ol className="steps">
          {page.steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="cta">
        <p>{t("This is an MVP on the Solana test network. Want to try it with your course or ask a question?", "Это MVP в тестовой сети Solana. Хотите попробовать на своём курсе или задать вопрос?")}</p>
        <a className="button" href="#contacts">{t("Contact us", "Связаться с нами")}</a>
        <a className="button ghost" href="#project">{t("Watch the video", "Смотреть видео")}</a>
      </section>
    </>
  );
}
