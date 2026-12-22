import { defineField, defineType } from "sanity";

export const blogPost = defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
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
      name: "category",
      title: "Display Category",
      type: "string",
      options: {
        list: [
          { title: "NEIGHBOURHOODS", value: "NEIGHBOURHOODS" },
          { title: "JOINT VENTURE", value: "JOINT VENTURE" },
          { title: "HOME BUYING", value: "HOME BUYING" },
          { title: "CONSTRUCTION", value: "CONSTRUCTION" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "filter",
      title: "Filter Key",
      type: "string",
      description: "Must match a filter tab key (neighbourhoods, jv, buying, construction)",
      options: {
        list: [
          { title: "Neighbourhoods", value: "neighbourhoods" },
          { title: "Joint Venture", value: "jv" },
          { title: "Home Buying", value: "buying" },
          { title: "Construction", value: "construction" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "date",
      title: "Published Label (e.g. DECEMBER 2026)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Sort Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "readTime",
      title: "Read Time (e.g. 4 MIN READ)",
      type: "string",
      initialValue: "4 MIN READ",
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
      initialValue: "is-ashok",
    }),
    defineField({
      name: "image",
      title: "Cover Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured Lead Story",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "content",
      title: "Article Paragraphs",
      type: "array",
      of: [{ type: "text", rows: 4 }],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  orderings: [
    {
      title: "Published Date, Newest",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "image",
      featured: "featured",
    },
    prepare({ title, subtitle, media, featured }) {
      return {
        title: featured ? `★ ${title}` : title,
        subtitle,
        media,
      };
    },
  },
});