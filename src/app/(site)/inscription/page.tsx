import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupExperience } from "@/components/signup/SignupExperience";

export const metadata: Metadata = {
  title: "Inscription · ProLodges",
  description:
    "Créez votre compte ProLodges en quelques secondes. Inscription gratuite, sans engagement, matching IA et paiement sécurisé.",
};

export default function InscriptionPage() {
  return (
    <Suspense fallback={null}>
      <SignupExperience />
    </Suspense>
  );
}
