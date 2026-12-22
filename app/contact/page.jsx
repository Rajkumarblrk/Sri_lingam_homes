import Header from "../header";
import Footer from "../footer";
import ContactHero from "./contactHero";
import ContactDetails from "./contactDetails";
import ContactEnquiry from "./contactEnquiry";
import ContactMap from "./contactMap";

export const metadata = {
  title: "Contact Sri Lingam Homes | Chennai",
  description:
    "Contact Sri Lingam Homes at Ashok Nagar, Chennai. Phone +91 98411 33340. Enquire about property projects or joint ventures.",
  openGraph: {
    title: "Contact Sri Lingam Homes | Chennai",
    description:
      "Contact Sri Lingam Homes at Ashok Nagar, Chennai. Phone +91 98411 33340. Enquire about property projects or joint ventures.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        <ContactHero />
        <ContactDetails />
        <ContactEnquiry />
        <ContactMap />
      </main>
      <Footer />
    </>
  );
}