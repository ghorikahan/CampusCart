import { redirect } from "next/navigation";

export default function DashboardListingsRedirect() {
  redirect("/dashboard?tab=listings");
}
