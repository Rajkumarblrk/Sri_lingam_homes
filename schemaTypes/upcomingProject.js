import { defineField, defineType } from "sanity";

export const upcomingProject = defineType({
  name: "upcomingProject",
  title: "Upcoming Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug / ID",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "areaKey",
      title: "Area Filter Key",
      type: "string",
      options: {
        list: [
          { title: "West Mambalam", value: "mambalam" },
          { title: "Ashok Nagar", value: "ashok" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "areaLabel",
      title: "Area Display Label",
      type: "string",
      description: "e.g. WEST MAMBALAM · CHENNAI",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Status Badge",
      type: "string",
      description: "e.g. UPCOMING LAUNCH, PRE-LAUNCH ENQUIRY, PLANNING STAGE",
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
          { title: "Copper", value: "is-copper" },
          { title: "Blue", value: "is-blue" },
          { title: "Completed", value: "is-completed" },
        ],
      },
      initialValue: "is-mambalam",
    }),
    defineField({
      name: "image",
      title: "Project Elevation Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "config",
      title: "Configuration",
      type: "string",
      description: "e.g. Premium 2 & 3 BHK Homes",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "highlights",
      title: "Key Highlights",
      type: "string",
      description: "e.g. Covered car parking · Automatic lift · Vaastu-compliant planning",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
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