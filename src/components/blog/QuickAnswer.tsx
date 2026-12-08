import type { ArticleQuickAnswer } from "@/lib/sanity";

interface QuickAnswerProps {
  data?: ArticleQuickAnswer;
  keyTakeaways?: string[];
}

/** Short answer and key takeaways at the top of a post. */
export function QuickAnswer({ data, keyTakeaways }: QuickAnswerProps) {
  const directAnswer = data?.directAnswer?.trim();
  const recommendation = data?.mainRecommendation?.trim();
  const takeaways = (data?.takeaways?.length ? data.takeaways : keyTakeaways) || [];

  if (!directAnswer && !recommendation && takeaways.length === 0) return null;

  return (
    <aside className="box sand" aria-label="Quick answer">
      <span className="mono">Quick answer</span>
      {directAnswer && <p style={{ fontWeight: 600 }}>{directAnswer}</p>}
      {recommendation && (
        <p>
          <span className="lbl" style={{ background: "#D5FF40" }}>
            Our suggestion
          </span>
          {recommendation}
        </p>
      )}
      {takeaways.length > 0 && (
        <ul className="list" style={{ margin: "8px 0 0" }}>
          {takeaways.map((takeaway, index) => (
            <li key={index}>{takeaway}</li>
          ))}
        </ul>
      )}
    </aside>
  );
}
