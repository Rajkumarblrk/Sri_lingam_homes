import { defineField, defineType } from "sanity";

export const ongoingProject = defineType({
  name: "ongoingProject",
  title: "Ongoing Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "name",
      title: "Image Alt Name",
      description: "Optional name used in image alt text (falls back to title if left blank)",
      type: "string",
    }),
    defineField({
      name: "area",
      title: "Locality / Area",
      description: "e.g. WEST MAMBALAM, ASHOK NAGAR, MARAIMALAI NAGAR",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "theme",
      title: "Visual Theme Class",
      type: "string",
      options: {
        list: [
          { title: "Mambalam", value: "is-mambalam" },
          { title: "Ashok", value: "is-ashok" },
          { title: "Blue", value: "is-blue" },
          { title: "Copper", value: "is-copper" },
          { title: "Completed", value: "is-completed" },
        ],
      },
      initialValue: "is-mambalam",
    }),
    defineField({
      name: "image",
      title: "Project Image",
      description: "Optional — if left empty, an illustrative architectural visual label is shown",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "details",
      title: "Project Details",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Status Label",
      description: "e.g. Ongoing on homepage, Sold out on source site, Announced for June 2026",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "status",
      media: "image",
    },
  },
});