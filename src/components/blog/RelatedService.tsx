import Link from "next/link";
import { relatedServicesForCategory } from "@/constants/blog-categories";

interface RelatedServiceProps {
  category?: string;
}

/** Dark "Related service" block inside a post, driven by the category to service mapping. */
export function RelatedService({ category }: RelatedServiceProps) {
  const services = relatedServicesForCategory(category);
  if (services.length === 0) return null;

  return (
    <aside className="svc-aside" aria-label="Related service">
      <p className="mono">Related service</p>
      {services.map((service) => (
        <Link key={service.href} href={service.href}>
          <span>
            <strong>{service.label}</strong>
            <br />
            <span>{service.description}</span>
          </span>
          <span style={{ color: "#D5FF40" }} aria-hidden="true">
            →
          </span>
        </Link>
      ))}
    </aside>
  );
}
