import "./style.css";
import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";

const title = "Sri Lingam Homes | Premium Homes & Residential Builders in Chennai";
const description =
  "Explore Sri Lingam Homes, a Chennai-based developer established in 1999 with 80+ completed projects and 1,000+ happy customers.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/assets/img/favicon.png" },
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#df1716",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="redesign-v3">{children}</body>
    </html>
  );
}

