import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

export const client = createClient({
  projectId: "ixgkc95b",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
});

const builder = imageUrlBuilder(client);

export function urlFor(source) {
  return builder.image(source);
}

export const BLOG_POSTS_QUERY = `*[_type == "blogPost"] | order(publishedAt desc) {
  "id": slug.current,
  category,
  filter,
  date,
  readTime,
  theme,
  "image": image.asset->url,
  title,
  excerpt,
  featured,
  content
}`;

export const REVIEWS_QUERY = `*[_type == "review"] | order(order asc, _createdAt desc) {
  "id": _id,
  category,
  tag,
  author,
  location,
  quote
}`;

export const UPCOMING_PROJECTS_QUERY = `*[_type == "upcomingProject"] | order(order asc, _createdAt desc) {
  "id": slug.current,
  areaKey,
  areaLabel,
  status,
  theme,
  "image": image.asset->url,
  title,
  config,
  highlights,
  summary
}`;

export const ONGOING_PROJECTS_QUERY = `*[_type == "ongoingProject"] | order(order asc, _createdAt desc) {
  "id": _id,
  theme,
  "image": image.asset->url,
  "name": coalesce(name, title),
  area,
  title,
  details,
  status
}`;