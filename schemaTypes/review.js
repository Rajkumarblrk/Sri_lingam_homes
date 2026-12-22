import { defineField, defineType } from "sanity";

export const review = defineType({
  name: "review",
  title: "Customer Review",
  type: "document",
  fields: [
    defineField({
      name: "author",
      title: "Customer / Partner Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Filter Category",
      type: "string",
      options: {
        list: [
          { title: "2 & 3 BHK Homes", value: "homes" },
          { title: "Joint Venture", value: "jv" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tag",
      title: "Badge Tag",
      description: "e.g. 2 & 3 BHK RESIDENCE · ASHOK NAGAR or JOINT VENTURE PARTNER · WEST MAMBALAM",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      description: "e.g. Ashok Nagar, Chennai",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "quote",
      title: "Review Quote",
      type: "text",
      rows: 4,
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
      title: "author",
      subtitle: "tag",
    },
  },
});