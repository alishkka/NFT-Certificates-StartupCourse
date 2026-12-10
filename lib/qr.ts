import qrcode from "qrcode-generator";

/** QR code as an inline image, generated in the browser (no external service). */
export function qrDataUrl(text: string): string {
  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();
  return qr.createDataURL(8, 16);
}
