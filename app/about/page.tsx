import Header from "../header";
import Footer from "../footer";
import AboutHero from "./about-hero";
import AboutIntro from "./about-intro";
import Milestones from "./milestones";
import Team from "./team";

export const metadata = {
  title: "About Sri Lingam Homes | Our Story & Team",
  description:
    "Learn about Sri Lingam Homes, established in 1999, with 80+ projects and the original founder, director and company team profiles.",
  // alternates: { canonical: "https://www.srilingamhomes.com/about.html" },
  alternates: { canonical: "https://www.srilingamhomes.com/about.html" },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <AboutHero />
        <AboutIntro />
        <Milestones />
        <Team />
      </main>
      <Footer />
    </>
  );
}
