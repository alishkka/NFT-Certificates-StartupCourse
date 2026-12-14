import CertificateCard from "../app/certificate-card";
import "./landing.css";

const FEATURES = [
  ["Verifiable", "Each certificate is an NFT in the organization's collection on Solana Devnet, with its image attached."],
  ["Non-transferable", "The NFT is frozen in the graduate's wallet, so it cannot be sold or passed to someone else."],
  ["Easy to check", "Scan the QR code or search by email. No wallet and no sign-up needed."],
];

const STEPS = [
  ["Issue", "The organizer fills in the graduate's details and signs with their wallet."],
  ["Receive", "The graduate gets the certificate as an NFT, with a QR code on it."],
  ["Verify", "Anyone scans the code and sees the record on chain."],
];

export default function Landing({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="landing">
      <header>
        <img src="brand/logo-mark.png" alt="" />
        <strong>NFT Certificates</strong>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">KBTU Startup Incubator · startup-course.com</p>
            <h1>Certificates that prove themselves</h1>
            <p className="lead">A paper diploma can be lost and a PDF can be edited. An NFT certificate keeps a record on Solana that anyone can check.</p>
          </div>
          <CertificateCard recipientName="Your Name" certificateNumber="—" issueDate="2026-12-14" program="Технологическое предпринимательство и стартапы" sample />
        </section>

        <section className="features">
          {FEATURES.map(([title, text]) => (
            <article key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </section>

        <section>
          <p className="eyebrow">How it works</p>
          <ol className="steps">
            {STEPS.map(([title, text]) => (
              <li key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer>
        <span>Educational MVP on Solana Devnet</span>
        {/* the hidden way into the product; "#app" in the address does the same */}
        <button type="button" className="secret" aria-label="Open the product" onClick={onEnter}>✦</button>
      </footer>
    </div>
  );
}
