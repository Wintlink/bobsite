import { Hero } from "@/components/home/Hero";
import { NearbySpaces } from "@/components/home/NearbySpaces";
import { WeeklyFavorites } from "@/components/home/WeeklyFavorites";
import { MapTeaser } from "@/components/home/MapTeaser";
import { ProOrHost } from "@/components/home/ProOrHost";
import { Matching } from "@/components/home/Matching";
import { Testimonials } from "@/components/home/Testimonials";
import { Pricing } from "@/components/home/Pricing";
import { Newsletter } from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NearbySpaces />
      <WeeklyFavorites />
      <MapTeaser />
      <ProOrHost />
      <Matching />
      <Testimonials />
      <Pricing />
      <Newsletter />
    </>
  );
}
