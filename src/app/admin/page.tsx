import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminExperience } from "@/components/admin/AdminExperience";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Back office · ProLodges",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    redirect("/connexion?next=/admin");
  }
  return <AdminExperience />;
}
