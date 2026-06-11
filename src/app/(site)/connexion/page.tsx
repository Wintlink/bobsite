import type { Metadata } from "next";
import { LoginExperience } from "@/components/auth/LoginExperience";

export const metadata: Metadata = {
  title: "Connexion · ProLodges",
  description: "Connectez-vous à votre espace ProLodges.",
};

export default function ConnexionPage() {
  return <LoginExperience />;
}
