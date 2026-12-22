import { redirect } from "next/navigation";

// Upcoming projects now live on the combined projects page.
export default function UpcomingProjectsPage() {
  redirect("/projects?tab=upcoming");
}
