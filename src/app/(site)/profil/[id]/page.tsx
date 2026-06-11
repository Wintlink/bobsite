import type { Metadata } from "next";
import { hosts } from "@/lib/data";
import { getProfile, profileIds } from "@/lib/profile-data";
import { ProfileHeaderCard } from "@/components/profile/ProfileHeaderCard";
import { ProfileDescription } from "@/components/profile/ProfileDescription";
import { ProfileExperience } from "@/components/profile/ProfileExperience";
import { ProfileCharacteristics } from "@/components/profile/ProfileCharacteristics";
import { ProfileNeeds } from "@/components/profile/ProfileNeeds";
import { ProfileMap } from "@/components/profile/ProfileMap";
import { ProfileStatsBand } from "@/components/profile/ProfileStatsBand";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return profileIds.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const profile = getProfile(id);
  return {
    title: `${profile.name} · Profil professionnel — ProLodges`,
    description: profile.role,
  };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = getProfile(id);
  const avatar = hosts[profile.id]?.avatar ?? hosts.sophie.avatar;

  return (
    <>
      {/* top of page — clears the fixed 72px header */}
      <div className="pt-[72px]">
        <div className="container-px space-y-16 py-10 sm:space-y-20 sm:py-14">
          <ProfileHeaderCard profile={profile} avatar={avatar} />

          {/* Description + Expériences */}
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ProfileDescription profile={profile} />
            <Reveal delay={0.1}>
              <ProfileExperience profile={profile} />
            </Reveal>
          </div>

          <Reveal>
            <ProfileCharacteristics profile={profile} />
          </Reveal>

          <Reveal>
            <ProfileNeeds profile={profile} />
          </Reveal>

          <ProfileMap profile={profile} />
        </div>
      </div>

      {/* dark stats band — full bleed */}
      <ProfileStatsBand profile={profile} />
    </>
  );
}
