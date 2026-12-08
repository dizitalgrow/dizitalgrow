import type { Metadata } from "next";
import Body from "@/content/not-found";

export const metadata: Metadata = {
  title: "Page not found | DizitalGrow",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <Body />;
}
