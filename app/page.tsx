import { Hero } from "@/components/home/hero";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedFoods } from "@/components/home/featured-foods";
import { Story } from "@/components/home/story";
import { Testimonials } from "@/components/home/testimonials";
import { Cta } from "@/components/home/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedFoods />
      <Story />
      <Testimonials />
      <Cta />
    </>
  );
}
