import { Reveal } from "@/components/ui/Reveal";
import type { Profile } from "@/lib/profile-data";

export function ProfileDescription({ profile }: { profile: Profile }) {
  return (
    <Reveal>
      <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        Description <span className="text-azure">personnelle</span>
      </h2>
      <div className="mt-5 space-y-4 font-serif text-[15px] leading-relaxed text-ink/75">
        {profile.description.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </Reveal>
  );
}
