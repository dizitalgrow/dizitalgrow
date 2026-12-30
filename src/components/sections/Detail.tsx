import Link from "next/link";

export interface DetailItem {
  title: string;
  text: string;
  link?: { label: string; href: string };
}

/** Longer answers for buyers: the heading stays in view while the answers scroll. */
export function Detail({ title, items, sand = false }: { title: string; items: DetailItem[]; sand?: boolean }) {
  return (
    <section className={sand ? "sec sand" : "sec"}>
      <div className="wrap detail">
        <h2>{title}</h2>
        <div className="detail-list">
          {items.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.link && <Link href={item.link.href}>{item.link.label}</Link>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
