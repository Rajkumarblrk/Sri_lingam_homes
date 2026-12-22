import { redirect } from "next/navigation";

// Completed projects now live on the combined projects page.
export default function CompletedProjectsPage() {
  redirect("/projects?tab=completed");
}