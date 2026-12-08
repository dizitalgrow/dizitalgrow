import { Faq } from "@/components/ui/Faq";
import type { ArticleFaqItem } from "@/lib/sanity";

interface FAQSectionProps {
  heading?: string;
  items?: ArticleFaqItem[];
  id?: string;
}

/** FAQ heading plus the shared accordion. */
export function FAQSection({ heading = "Frequently asked questions", items, id }: FAQSectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <>
      <h2 id={id}>{heading}</h2>
      <Faq items={items.map((item) => ({ question: item.question, answer: item.answer }))} />
    </>
  );
}
