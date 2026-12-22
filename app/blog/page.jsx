import Header from "../header";
import Footer from "../footer";
import BlogHero from "./blogHero";
import BlogArticles from "./blogArticles";
import BlogConsultation from "./blogConsultation";
import { client, BLOG_POSTS_QUERY } from "../../lib/Sanity";

export const metadata = {
  title: "Blog & Real Estate Insights | Sri Lingam Homes Chennai",
  description:
    "Read home-buying guides, Chennai neighbourhood insights, construction tips, and joint venture advice from Sri Lingam Homes.",
  openGraph: {
    title: "Blog & Real Estate Insights | Sri Lingam Homes Chennai",
    description:
      "Read home-buying guides, Chennai neighbourhood insights, construction tips, and joint venture advice from Sri Lingam Homes.",
    type: "website",
  },
};

export default async function BlogPage() {
  let posts = [];

  try {
    const data = await client.fetch(BLOG_POSTS_QUERY);
    posts = Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Failed to fetch blog posts during build:", err);
    posts = [];
  }

  return (
    <>
      <Header />
      <main id="main">
        <BlogHero />
        <BlogArticles posts={posts} />
        <BlogConsultation />
      </main>
      <Footer />
    </>
  );
}