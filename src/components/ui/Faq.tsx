export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * FAQ list from the design system: native details rows, the first one open.
 * The same items feed the page's FAQPage JSON-LD, so visible text and
 * structured data always match.
 */
export function Faq({ items, firstOpen = true }: { items: FaqItem[]; firstOpen?: boolean }) {
  return (
    <div className="faq">
      {items.map((item, index) => (
        <details key={item.question} open={firstOpen && index === 0}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
