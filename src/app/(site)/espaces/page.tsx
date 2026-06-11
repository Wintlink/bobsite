import type { Metadata } from "next";
import { SearchExperience } from "@/components/search/SearchExperience";
import { getAllSpaces } from "@/lib/spaces-db";

export const metadata: Metadata = {
  title: "Espaces à louer · ProLodges",
  description:
    "Explorez les espaces professionnels flexibles disponibles près de chez vous — bien-être, soin, sport. Carte, liste et filtres avancés.",
};

// Always read fresh data so back-office changes show up immediately
export const dynamic = "force-dynamic";

type SearchParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined): string =>
  (Array.isArray(v) ? v[0] : v) ?? "";

export default async function EspacesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const [spaces, params] = await Promise.all([getAllSpaces(), searchParams]);

  return (
    <div className="pt-[88px]">
      <SearchExperience
        spaces={spaces}
        initialParams={{
          profession: first(params.profession),
          ville: first(params.ville),
          quand: first(params.quand),
          budget: first(params.budget),
          surface: first(params.surface),
          capacite: first(params.capacite),
          tri: first(params.tri),
        }}
      />
    </div>
  );
}
