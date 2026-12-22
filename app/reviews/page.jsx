import { Suspense } from "react";
import Header from "../header";
import Footer from "../footer";
import ReviewsHero from "./reviewsHero";
import ReviewsList from "./reviewsList";
import { client, REVIEWS_QUERY } from "../../lib/Sanity";

export const metadata = {
  title: "Customer Reviews | Sri Lingam Homes Chennai",
  description:
    "Read homeowner and joint venture reviews for Sri Lingam Homes across Chennai, including Ashok Nagar, West Mambalam, Kodambakkam, and Adyar.",
  openGraph: {
    title: "Customer Reviews | Sri Lingam Homes Chennai",
    description:
      "Read homeowner and joint venture reviews for Sri Lingam Homes across Chennai, including Ashok Nagar, West Mambalam, Kodambakkam, and Adyar.",
    type: "website",
  },
};

async function ReviewsSection() {
  let reviews = [];

  try {
    const data = await client.fetch(REVIEWS_QUERY);
    reviews = Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Failed to fetch reviews from Sanity:", err);
    reviews = [];
  }

  return <ReviewsList reviews={reviews} />;
}

export default function ReviewsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <ReviewsHero />
        <Suspense
          fallback={
            <section className="section team-section">
              <div className="container">
                <p>Loading customer reviews...</p>
              </div>
            </section>
          }
        >
          <ReviewsSection />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}