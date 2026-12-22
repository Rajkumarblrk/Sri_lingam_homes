import Header from "../header";
import Footer from "../footer";
import JvHero from "./jvHero";
import JvOverview from "./jvOverview";
import JvEnquiry from "./jvEnquiry";

export const metadata = {
  title: "Joint Venture Construction in Chennai | Sri Lingam Homes",
  description:
    "Own land in Chennai? Sri Lingam Homes invites landowners to discuss joint venture development with a free site visit and quotation.",
  openGraph: {
    title: "Joint Venture Construction in Chennai | Sri Lingam Homes",
    description:
      "Own land in Chennai? Sri Lingam Homes invites landowners to discuss joint venture development with a free site visit and quotation.",
    type: "website",
  },
};

export default function JointVenturePage() {
  return (
    <>
      <Header />
      <main id="main">
        <JvHero />
        <JvOverview />
        <JvEnquiry />
      </main>
      <Footer />
    </>
  );
}