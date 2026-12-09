import { defineField, defineType } from "sanity";

export const seoSettings = defineType({
  name: "seoSettings",
  title: "SEO & AI Search Settings",
  type: "document",
  fields: [
    defineField({
      name: "payload",
      title: "JSON Payload",
      type: "text",
      readOnly: true,
    }),
    defineField({
      name: "updatedAt",
      title: "Last Updated",
      type: "datetime",
      readOnly: true,
    }),
  ],
});
