/* eslint-disable @next/next/no-img-element */

type Props = {
  recipientName: string;
  certificateNumber: string;
  issueDate: string;
  program: string;
  /** Verification QR code (data URL); only for certificates that exist. */
  qr?: string;
  /** Watermark for form previews that are not issued certificates. */
  sample?: boolean;
};

const formatDate = (value: string) => {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}.${month}.${year}` : value;
};

export default function CertificateCard({ recipientName, certificateNumber, issueDate, program, qr, sample }: Props) {
  return (
    <div className="certificate-preview">
      <img src="certificate-template.png" alt="Certificate" />
      <div className="preview-number">
        <span>№{certificateNumber || "—"}</span>
        <span>от {formatDate(issueDate)}</span>
      </div>
      {/* long names shrink so they are never clipped */}
      <h3 style={recipientName.length > 22 ? { fontSize: `${(4.3 * 22) / recipientName.length}cqw` } : undefined}>{recipientName || "Recipient name"}</h3>
      <p>успешно прошёл(ла) программу инкубации «{program}», включающую следующие темы:</p>
      {qr && <img className="certificate-qr" src={qr} alt="QR code that opens the verification page" />}
      {sample && <div className="sample-mark">ОБРАЗЕЦ · PREVIEW ONLY</div>}
    </div>
  );
}
