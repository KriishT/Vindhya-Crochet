import Hero               from "@/components/Hero";
import TrendingCategories from "@/components/TrendingCategories";
import FeaturedProducts   from "@/components/FeaturedProducts";
import About              from "@/components/About";
import Footer             from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Hero />
      <TrendingCategories />
      <FeaturedProducts />
      <About />
      <Footer />
    </main>
  );
}
