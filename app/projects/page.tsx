import { Suspense } from "react";
import Link from "next/link";
import Header from "../header";
import Footer from "../footer";
import Motion from "../motion";
import ProjectsSection, { ProjectsBoard } from "./projects-section";
import { client, ONGOING_PROJECTS_QUERY, UPCOMING_PROJECTS_QUERY } from "../../lib/Sanity";
import "../home.css";
import "./projects.css";

export const metadata = {
  title: "Sri Lingam Homes Projects | Ongoing, Upcoming & Completed in Chennai",
  description:
    "Explore featured, ongoing, upcoming and completed Sri Lingam Homes projects in West Mambalam, Ashok Nagar and across Chennai.",
  alternates: { canonical: "https://www.srilingamhomes.com/projects.html" },
};

const fonts =
  "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap";

// null means the request failed, so the page can say so and still show the rest.
async function load(query: string) {
  try {
    return await client.fetch(query);
  } catch (error) {
    console.error("Could not load projects from Sanity", error);
    return null;
  }
}

async function LiveProjects() {
  const [ongoing, upcoming] = await Promise.all([
    load(ONGOING_PROJECTS_QUERY),
    load(UPCOMING_PROJECTS_QUERY),
  ]);
  return <ProjectsSection ongoing={ongoing} upcoming={upcoming} />;
}

export default function ProjectsPage() {
  return (
    <div className="home projects-page">
      <link rel="stylesheet" href={fonts} precedence="default" />
      <Motion />
      <Header />
      <main id="main">
        <section className="p-hero">
          <div className="container">
            <nav className="p-crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Projects
            </nav>
            <h1>Our projects</h1>
            <p>Featured, ongoing, upcoming and completed homes from Sri Lingam Homes, together in one place.</p>
          </div>
        </section>

        <Suspense fallback={<ProjectsBoard tab="featured" loading />}>
          <LiveProjects />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}