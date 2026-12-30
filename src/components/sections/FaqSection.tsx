import { Faq, type FaqItem } from "@/components/ui/Faq";

export function FaqSection({ title, items, sand = false }: { title: string; items: FaqItem[]; sand?: boolean }) {
  return (
    <section className={sand ? "sec sand" : "sec"}>
      <div className="wrap detail">
        <h2>{title}</h2>
        <Faq items={items} />
      </div>
    </section>
  );
}
