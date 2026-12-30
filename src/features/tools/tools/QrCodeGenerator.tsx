"use client";

import { useState } from "react";
import { type EccLevel, generateQRCodeDataURL, generateQRCodeSVG, wifiCode } from "../logic/qr-code";
import { buildWhatsAppLink } from "../logic/text";
import { Choice, TextField } from "../ui/fields";

const TYPES = [["link", "Link or text"], ["whatsapp", "WhatsApp"], ["wifi", "Wi-Fi"], ["phone", "Phone"], ["email", "Email"]] as const;
const SIZES = [[512, "512 px"], [1024, "1024 px"], [2048, "2048 px"]] as const;
const LEVELS = [["M", "Normal"], ["H", "Strong, for print"]] as const;

function download(href: string, name: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = name;
  link.click();
}

export function QrCodeGenerator() {
  const [type, setType] = useState<(typeof TYPES)[number][0]>("link");
  const [link, setLink] = useState("https://dizitalgrow.in");
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [network, setNetwork] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [size, setSize] = useState<number>(1024);
  const [ecc, setEcc] = useState<EccLevel>("M");
  const [hasFailed, setHasFailed] = useState(false);

  const dialled = number.replace(/[^\d+]/g, "");
  const content = {
    link: link.trim(),
    whatsapp: buildWhatsAppLink(number, message) ?? "",
    wifi: wifiCode(network, password),
    phone: dialled && `tel:${dialled}`,
    email: email.trim() && `mailto:${email.trim()}`,
  }[type];
  const svg = generateQRCodeSVG(content, ecc);

  const downloadSvg = () => {
    if (!svg) return;
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    download(url, "qr-code.svg");
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const downloadPng = async () => {
    try {
      download(await generateQRCodeDataURL(content, size, ecc), `qr-code-${size}px.png`);
      setHasFailed(false);
    } catch {
      setHasFailed(true);
    }
  };

  return (
    <div className="calc">
      <div className="calc-in">
        <Choice label="What should it open?" value={type} options={TYPES} onChange={setType} />
        {type === "link" && <TextField label="Link or text" value={link} onChange={setLink} placeholder="https://yourwebsite.com/menu" />}
        {(type === "whatsapp" || type === "phone") && (
          <TextField
            label="Phone number"
            type="tel"
            value={number}
            onChange={setNumber}
            placeholder="98765 43210"
            error={type === "whatsapp" && number.trim() && !content ? "Check the number. Include the country code if it isn't an Indian mobile." : null}
          />
        )}
        {type === "whatsapp" && <TextField label="First message (optional)" value={message} onChange={setMessage} />}
        {type === "wifi" && (
          <>
            <TextField label="Network name" value={network} onChange={setNetwork} />
            <TextField label="Password" value={password} onChange={setPassword} hint="Leave empty for an open network. It stays in your browser." />
          </>
        )}
        {type === "email" && <TextField label="Email address" type="email" value={email} onChange={setEmail} />}
        <Choice label="Damage protection" value={ecc} options={LEVELS} onChange={setEcc} />
        <Choice label="PNG size" value={size} options={SIZES} onChange={setSize} />
      </div>
      <div className="calc-out ink">
        {svg ? (
          <div className="qr" role="img" aria-label="Your QR code" dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <p className="out-text">{content ? "This text is too long for a QR code. Use a shorter link." : "Fill in the details to see your code."}</p>
        )}
        <div className="row g1">
          <button type="button" className="btn p" disabled={!svg} onClick={downloadPng}>
            Download PNG
          </button>
          <button type="button" className="btn" disabled={!svg} onClick={downloadSvg}>
            Download SVG
          </button>
        </div>
        <p role="status">{hasFailed ? "The PNG could not be made. Try the SVG." : "Scan it with your own phone before you print."}</p>
      </div>
    </div>
  );
}
