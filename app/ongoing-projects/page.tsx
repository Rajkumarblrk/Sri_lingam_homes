import { redirect } from "next/navigation";

// Ongoing projects now live on the combined projects page.
export default function OngoingProjectsPage() {
  redirect("/projects?tab=ongoing");
}
