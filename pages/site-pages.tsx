import { useLang } from "../lib/i18n";

const YOUTUBE_ID = "NKXJ4DrLMzY";
const PRESENTATION_URL = "https://canva.link/fi4o90opx2lcwoj";
const TELEGRAM_URL = "https://t.me/thenotoriouskentik";
const GITHUB_URL = "https://github.com/alishkka";
// KBTU, Tole Bi 59, Almaty: home of the startup incubator the project comes from.
const MAP_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=76.9370%2C43.2520%2C76.9510%2C43.2590&layer=mapnik&marker=43.2557%2C76.9431";
const MAP_LINK = "https://www.openstreetmap.org/?mlat=43.2557&mlon=76.9431#map=17/43.2557/76.9431";

function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="page-head">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </section>
  );
}

export function AboutPage() {
  const { t } = useLang();
  const team = [
    {
      initials: "A",
      name: "Alinur",
      role: t("Founder and developer", "Автор проекта и разработчик"),
      text: t("Built the certificate app, the Solana issuance flow, the public verifier and this site.", "Приложение, выпуск сертификатов в Solana, публичная проверка и этот сайт."),
      link: [GITHUB_URL, "GitHub @alishkka"],
    },
    {
      initials: "K",
      name: "@thenotoriouskentik",
      role: t("Team captain", "Капитан команды"),
      text: t("Leads the team and is the contact for partners and the jury.", "Ведёт команду, контакт для партнёров и жюри."),
      link: [TELEGRAM_URL, "Telegram @thenotoriouskentik"],
    },
  ];
  return (
    <>
      <PageHead
        eyebrow={t("About us", "О нас")}
        title={t("We make certificates you can check yourself", "Мы делаем сертификаты, которые можно проверить самому")}
        lead={t(
          "NFT Certificates started in the KBTU Startup Incubator (startup-course.com). Our goal: a graduate shows a link or a QR code, and anyone can see who issued the certificate, without calling the organizer.",
          "NFT Certificates появился в стартап-инкубаторе КБТУ (startup-course.com). Наша цель: выпускник показывает ссылку или QR-код, и любой видит, кто выдал сертификат, не звоня организатору."
        )}
      />
      <section>
        <p className="eyebrow">{t("Team", "Команда")}</p>
        <div className="team">
          {team.map((member) => (
            <article key={member.name}>
              <div className="avatar" aria-hidden="true">{member.initials}</div>
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <p>{member.text}</p>
              <a href={member.link[0]} target="_blank" rel="noreferrer">{member.link[1]}</a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function ProjectPage() {
  const { t } = useLang();
  const idea = [
    [t("Problem", "Проблема"), t("Paper certificates get lost, PDFs can be edited, and checking one means writing to the organizer and waiting.", "Бумажные сертификаты теряются, PDF можно изменить, а для проверки нужно писать организатору и ждать.")],
    [t("Solution", "Решение"), t("Each certificate is an NFT in the organizer's collection on Solana. A QR code leads to a public check that needs no wallet.", "Каждый сертификат — NFT в коллекции организатора в Solana. QR-код ведёт на публичную проверку, кошелёк не нужен.")],
    [t("Who pays", "Кто платит"), t("Course organizers and accelerators that issue certificates. Subscription or per-certificate pricing is a hypothesis we will test in a pilot.", "Организаторы курсов и акселераторы, которые выдают сертификаты. Подписка или оплата за сертификат — гипотеза, проверим её на пилоте.")],
  ];
  const status = [
    t("Done: certificate form, issuance with a wallet, QR code, public check by email or phone.", "Готово: форма сертификата, выпуск через кошелёк, QR-код, публичная проверка по email или телефону."),
    t("Now: Solana test network (Devnet); images are stored for about 60 days.", "Сейчас: тестовая сеть Solana (Devnet), изображения хранятся около 60 дней."),
    t("Next: verified issuer registry, revocation, a pilot with a course provider.", "Дальше: реестр проверенных организаторов, отзыв сертификата, пилот с организатором курсов."),
  ];
  return (
    <>
      <PageHead
        eyebrow={t("The project", "О проекте")}
        title={t("Business idea, video and presentation", "Бизнес-идея, видео и презентация")}
      />
      <section>
        <div className="features">
          {idea.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <p className="eyebrow">{t("Video", "Видео")}</p>
        <div className="video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
            title={t("NFT Certificates pitch video", "Видео-питч NFT Certificates")}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>
      <section>
        <p className="eyebrow">{t("Presentation", "Презентация")}</p>
        <a className="button" href={PRESENTATION_URL} target="_blank" rel="noreferrer">
          {t("Open the presentation", "Открыть презентацию")}
        </a>
      </section>
      <section>
        <p className="eyebrow">{t("Where we are", "Где мы сейчас")}</p>
        <ul className="plain-list">
          {status.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </section>
    </>
  );
}

export function GalleryPage() {
  const { t } = useLang();
  const shots = [
    ["home.jpg", t("September: the first version of the certificate form", "Сентябрь: первая версия формы сертификата")],
    ["form-filled.jpg", t("Filling in a graduate's details", "Заполнение данных выпускника")],
    ["explorer.jpg", t("The certificate as an NFT in Solana Explorer", "Сертификат как NFT в Solana Explorer")],
    ["verification.jpg", t("Checks that run on the blockchain record", "Проверки по записи в блокчейне")],
    ["verify-result.jpg", t("Result of a public check", "Результат публичной проверки")],
    ["demo.jpg", t("The public demo after the November redesign", "Публичное демо после редизайна в ноябре")],
  ];
  return (
    <>
      <PageHead eyebrow={t("Gallery", "Галерея")} title={t("How the project looks", "Как выглядит проект")} />
      <section>
        <div className="gallery">
          {shots.map(([file, caption]) => (
            <figure key={file}>
              <a href={`gallery/${file}`} target="_blank" rel="noreferrer">
                <img src={`gallery/${file}`} alt={caption} loading="lazy" />
              </a>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}

export function NewsPage() {
  const { t } = useLang();
  const news = [
    ["2026-12-14", t("A landing page in Russian and English", "Лендинг на русском и английском"), t("The site now opens with a landing page that explains the problem, the solution and who it is for. A switch changes the language.", "Сайт теперь открывается лендингом: проблема, решение и для кого продукт. Язык меняется переключателем.")],
    ["2026-12-10", t("Real certificates with a QR code", "Настоящие сертификаты с QR-кодом"), t("The certificate now shows a QR code that leads to startup-course.com/nft. Certificates can be found by the graduate's email or phone, and certificate #3 was issued.", "На сертификате появился QR-код, он ведёт на startup-course.com/nft. Сертификат можно найти по email или телефону выпускника, выпущен сертификат №3.")],
    ["2026-11-11", t("A stronger public check and a redesign", "Надёжнее проверка и новый дизайн"), t("The verifier now checks the record on chain and gives a link to share. The interface got a simpler, minimal design.", "Проверка теперь сверяет запись в блокчейне и даёт ссылку, которой можно поделиться. Интерфейс стал проще и минималистичнее.")],
    ["2026-10-04", t("Demo on Vercel, presentation and pitch video", "Демо на Vercel, презентация и видео-питч"), t("We moved the demo to Vercel, wrote the documentation and a guide for the jury, and published the presentation and the pitch video.", "Перенесли демо на Vercel, написали документацию и инструкцию для жюри, опубликовали презентацию и видео-питч.")],
    ["2026-10-02", t("First public demo", "Первое публичное демо"), t("A read-only demo went online: visitors can edit a preview and check an existing certificate, but cannot issue new ones.", "Вышло демо только для просмотра: можно менять превью и проверить готовый сертификат, но выпускать новые нельзя.")],
    ["2026-09-26", t("Issuing through MetaMask", "Выпуск через MetaMask"), t("The app connects a Solana wallet in MetaMask and refuses to issue a certificate when the wallet has no test SOL.", "Приложение подключает кошелёк Solana в MetaMask и не даёт выпустить сертификат, если на кошельке нет тестовых SOL.")],
    ["2026-09-26", t("The project starts", "Старт проекта"), t("The first version: a certificate form in the Startup Course style with a live preview.", "Первая версия: форма сертификата в стиле Startup Course с живым превью.")],
  ];
  return (
    <>
      <PageHead
        eyebrow={t("News", "Новости")}
        title={t("Our path, step by step", "Наш путь по шагам")}
        lead={t("Milestones of the project, newest first.", "Вехи проекта, сначала новые.")}
      />
      <section>
        <ol className="timeline">
          {news.map(([date, title, text]) => (
            <li key={title}>
              <time dateTime={date}>{date}</time>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

export function ContactsPage() {
  const { t } = useLang();
  const contacts = [
    ["Telegram", TELEGRAM_URL, "@thenotoriouskentik"],
    ["GitHub", GITHUB_URL, "@alishkka"],
    [t("Course", "Курс"), "https://startup-course.com", "startup-course.com"],
  ];
  return (
    <>
      <PageHead
        eyebrow={t("Contacts", "Контакты")}
        title={t("Write to us", "Напишите нам")}
        lead={t("The fastest way is Telegram. We are based at KBTU, Tole Bi 59, Almaty.", "Быстрее всего — в Telegram. Мы находимся в КБТУ: Алматы, ул. Толе би, 59.")}
      />
      <section className="contacts">
        <dl>
          {contacts.map(([label, href, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><a href={href} target="_blank" rel="noreferrer">{text}</a></dd>
            </div>
          ))}
        </dl>
        <div className="map">
          <iframe src={MAP_URL} title={t("Map: KBTU, Almaty", "Карта: КБТУ, Алматы")} loading="lazy" />
          <a href={MAP_LINK} target="_blank" rel="noreferrer">{t("Open a larger map", "Открыть карту крупнее")}</a>
        </div>
      </section>
    </>
  );
}
