/** Google shows about this much of a title on desktop. It is a common estimate, not a published rule. */
export const TITLE_LIMIT = 580;

let context: CanvasRenderingContext2D | null | undefined;

/** Width in pixels of a title in the font Google uses on desktop. Browser only. */
export function titleWidth(title: string) {
  context ??= document.createElement("canvas").getContext("2d");
  if (!context) return title.length * 10;
  context.font = "20px Arial, sans-serif";
  return Math.round(context.measureText(title).width);
}

function decode(part: string) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}

/** "https://example.com/a/b" becomes the "https://example.com › a › b" line above a result. */
export function breadcrumb(address: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(address) ? address : `https://${address}`);
    const parts = url.pathname.split("/").filter(Boolean).map(decode);
    return { host: url.hostname.replace(/^www\./, ""), trail: [url.origin, ...parts].join(" › ") };
  } catch {
    return { host: "example.com", trail: address || "https://example.com" };
  }
}
