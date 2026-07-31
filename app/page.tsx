import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { PopularCities } from "@/components/home/PopularCities";
import { Stats } from "@/components/home/Stats";
import { Features } from "@/components/home/Features";
import { Agencies } from "@/components/home/Agencies";
import { CTA } from "@/components/home/CTA";
import { Blog } from "@/components/home/Blog";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProperties />
      <PopularCities />
      <Stats />
      <Features />
      <Agencies />
      <CTA />
      <Blog />
    </>
  );
}
