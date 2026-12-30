import QRCode from "qrcode";

export type EccLevel = "L" | "M" | "Q" | "H";

const QUIET_ZONE = 4;

/** SVG markup, or null when there is nothing to encode or the text is too long for a QR code. */
export function generateQRCodeSVG(text: string, ecc: EccLevel = "M"): string | null {
  if (!text.trim()) return null;
  try {
    const { modules } = QRCode.create(text.trim(), { errorCorrectionLevel: ecc });
    const size = modules.size + QUIET_ZONE * 2;
    let path = "";
    for (let row = 0; row < modules.size; row++) {
      for (let column = 0; column < modules.size; column++) {
        if (modules.get(row, column)) path += `M${column + QUIET_ZONE},${row + QUIET_ZONE}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#FFFFFF"/><path d="${path}" fill="#000000"/></svg>`;
  } catch {
    return null;
  }
}

export function generateQRCodeDataURL(text: string, size: number, ecc: EccLevel = "M"): Promise<string> {
  return QRCode.toDataURL(text.trim(), { width: size, margin: QUIET_ZONE, errorCorrectionLevel: ecc });
}

/** The format phones read to join a network. These five characters need a backslash. */
export function wifiCode(name: string, password: string) {
  if (!name.trim()) return "";
  const escape = (value: string) => value.replace(/([\;,:"])/g, "\\$1");
  return password ? `WIFI:T:WPA;S:${escape(name)};P:${escape(password)};;` : `WIFI:T:nopass;S:${escape(name)};;`;
}
