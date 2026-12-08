import { defineField, defineType } from "sanity";

/**
 * Real client testimonials only. The site shows a testimonial only when
 * `approved` is true (written permission from the client is on file).
 * Never add sample or placeholder testimonials.
 */
export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Quote (client's own words)",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().max(500),
    }),
    defineField({
      name: "clientName",
      title: "Client name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "clientRole", title: "Role / designation", type: "string" }),
    defineField({ name: "company", title: "Company or business", type: "string" }),
    defineField({ name: "city", title: "City", type: "string" }),
    defineField({
      name: "service",
      title: "Service delivered",
      type: "string",
      options: {
        list: [
          { title: "Website Development", value: "web-development" },
          { title: "Web Applications", value: "web-applications" },
          { title: "Mobile Apps", value: "mobile-apps" },
          { title: "Meta Ads", value: "meta-ads" },
          { title: "Google Ads", value: "google-ads" },
          { title: "SEO & Digital Visibility", value: "seo-visibility" },
          { title: "Conversion Tracking", value: "conversion-tracking" },
        ],
      },
    }),
    defineField({
      name: "result",
      title: "Measured result (optional, must be verifiable)",
      type: "string",
      description: "Only a result the client agreed to share, e.g. 'Cost per lead fell from ₹420 to ₹260 in 3 months'.",
    }),
    defineField({
      name: "photo",
      title: "Client photo or logo",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alternative text", type: "string" })],
    }),
    defineField({
      name: "approved",
      title: "Client approved publication",
      type: "boolean",
      description: "Tick only when you have the client's written permission to publish this.",
      initialValue: false,
    }),
    defineField({ name: "order", title: "Display order", type: "number" }),
  ],
  preview: {
    select: { title: "clientName", subtitle: "company", media: "photo" },
  },
});
